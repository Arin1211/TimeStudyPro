var React = require('react');
var useState = React.useState;
var useMemo = React.useMemo;
var View = require('react-native').View;
var Text = require('react-native').Text;
var TextInput = require('react-native').TextInput;
var TouchableOpacity = require('react-native').TouchableOpacity;
var ScrollView = require('react-native').ScrollView;
var ActivityIndicator = require('react-native').ActivityIndicator;
var Platform = require('react-native').Platform;
var Alert = require('react-native').Alert;
var MaterialIcons = require('@expo/vector-icons').MaterialIcons;
var MaterialCommunityIcons = require('@expo/vector-icons').MaterialCommunityIcons;
var useSafeAreaInsets = require('react-native-safe-area-context').useSafeAreaInsets;

var useTheme = require('../contexts/ThemeContext').useTheme;
var StudyPreviewModal = require('../components/StudyPreviewModal');
var constants = require('../constants');
var primaryColor = constants.primaryColor;
var errorColor = constants.errorColor;
var successColor = constants.successColor;
var HEADER_HEIGHT = constants.HEADER_HEIGHT;
var WINDOW_HEIGHT = constants.WINDOW_HEIGHT;
var platformHooks = require('../hooks/platformHooks');
var useQuery = platformHooks.useQuery;
var useMutation = platformHooks.useMutation;
var useShare = platformHooks.useShare;

var SavedStudiesScreen = function(props) {
  var navigation = props.navigation;
  var tc = useTheme(); var theme = tc.theme;
  var insets = useSafeAreaInsets();
  var searchState = useState(''); var search = searchState[0]; var setSearch = searchState[1];
  var previewStudyState = useState(null); var previewStudy = previewStudyState[0]; var setPreviewStudy = previewStudyState[1];
  var studiesQuery = useQuery('studies', {}, { column: 'created_at', ascending: false });
  var studiesData = studiesQuery.data; var loading = studiesQuery.loading; var refetch = studiesQuery.refetch;
  var deleteStudyMut = useMutation('studies', 'delete'); var deleteStudy = deleteStudyMut.mutate;
  var shareHook = useShare(); var shareText = shareHook.share;
  var studies = useMemo(function() {
    var all = studiesData || [];
    if (!search.trim()) return all;
    var q = search.toLowerCase();
    return all.filter(function(s) {
      return (s.pdf_name && s.pdf_name.toLowerCase().indexOf(q) >= 0) ||
        (s.operation && s.operation.toLowerCase().indexOf(q) >= 0) ||
        (s.component_no && s.component_no.toLowerCase().indexOf(q) >= 0);
    });
  }, [studiesData, search]);
  var handleDelete = function(study) {
    if (Platform.OS === 'web') {
      if (window.confirm('Delete ' + (study.pdf_name || 'this study') + '?')) { deleteStudy({ id: study.id }).then(function() { refetch(); }); }
    } else {
      Alert.alert('Delete Study', 'Delete ' + (study.pdf_name || 'this study') + '?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: function() { deleteStudy({ id: study.id }).then(function() { refetch(); }); } }
      ]);
    }
  };
  var handleShare = function(study) {
    var text = 'TimeStudy Pro Report\nPDF: ' + (study.pdf_name || 'N/A') + '\nOperation: ' + (study.operation || '') + '\nComponent: ' + (study.component_no || '') + '\nMachine: ' + (study.machine_name || '') + '\nDate: ' + (study.date || '') + '\nSMM/PC: ' + (study.smm_per_piece || 'N/A') + ' min';
    shareText({ message: text });
  };
  var scrollH = Platform.OS === 'web' ? undefined : (WINDOW_HEIGHT - insets.top - 60);
  return React.createElement(View, { style: { flex: 1, backgroundColor: theme.colors.background } },
    React.createElement(View, { style: { height: HEADER_HEIGHT + insets.top, paddingTop: insets.top, backgroundColor: theme.colors.card, borderBottomWidth: 1, borderBottomColor: theme.colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 } },
      React.createElement(TouchableOpacity, { onPress: function() { navigation.goBack(); }, style: { marginRight: 12 } },
        React.createElement(MaterialIcons, { name: 'arrow-back', size: 26, color: theme.colors.textPrimary })
      ),
      React.createElement(Text, { style: { flex: 1, fontSize: 18, fontWeight: '700', color: theme.colors.textPrimary } }, 'Saved Studies'),
      React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 13 } }, (studies.length) + ' / 50')
    ),
    React.createElement(View, { style: { padding: 16, paddingBottom: 8 } },
      React.createElement(View, { style: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.card, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: 14, height: 46 } },
        React.createElement(MaterialIcons, { name: 'search', size: 20, color: theme.colors.textSecondary }),
        React.createElement(TextInput, { value: search, onChangeText: setSearch, placeholder: 'Search studies...', placeholderTextColor: theme.colors.textSecondary, style: { flex: 1, paddingHorizontal: 10, color: theme.colors.textPrimary, fontSize: 15 } })
      )
    ),
    loading ? React.createElement(ActivityIndicator, { color: primaryColor, style: { flex: 1 } }) :
    studies.length === 0 ? React.createElement(View, { style: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 } },
      React.createElement(MaterialCommunityIcons, { name: 'file-search-outline', size: 64, color: theme.colors.textSecondary }),
      React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 16, marginTop: 16, textAlign: 'center' } }, 'No saved studies found')
    ) :
    React.createElement(ScrollView, { style: Platform.OS === 'web' ? { flex: 1 } : { height: scrollH }, contentContainerStyle: { padding: 16, paddingBottom: insets.bottom + 20 }, showsVerticalScrollIndicator: false },
      studies.map(function(study, idx) {
        return React.createElement(View, { key: study.id || String(idx), style: { backgroundColor: theme.colors.card, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: theme.colors.border } },
          React.createElement(View, { style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 } },
            React.createElement(View, { style: { flex: 1, marginRight: 8 } },
              React.createElement(Text, { style: { color: theme.colors.textPrimary, fontSize: 14, fontWeight: '700' } }, study.pdf_name || 'Study ' + (idx + 1)),
              React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 12, marginTop: 3 } }, study.operation + ' • ' + (study.date || ''))
            ),
            study.smm_per_piece ? React.createElement(View, { style: { backgroundColor: 'rgba(30,64,175,0.2)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5 } },
              React.createElement(Text, { style: { color: primaryColor, fontSize: 12, fontWeight: '700' } }, study.smm_per_piece + ' min'),
              React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 10 } }, 'SMM/PC')
            ) : null
          ),
          React.createElement(View, { style: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 } },
            React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 12 } }, 'Machine: ' + (study.machine_name || 'N/A')),
            React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 12 } }, 'Component: ' + (study.component_no || 'N/A'))
          ),
          React.createElement(View, { style: { flexDirection: 'row', justifyContent: 'flex-end', paddingTop: 8, borderTopWidth: 1, borderTopColor: theme.colors.border } },
            React.createElement(TouchableOpacity, { onPress: function() { setPreviewStudy(study); }, style: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(30,64,175,0.15)', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 7, marginRight: 6 } },
              React.createElement(MaterialIcons, { name: 'visibility', size: 15, color: primaryColor }),
              React.createElement(Text, { style: { color: primaryColor, fontSize: 12, marginLeft: 5, fontWeight: '600' } }, 'Preview')
            ),
            React.createElement(TouchableOpacity, { onPress: function() { handleShare(study); }, style: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(52,211,153,0.15)', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 7, marginRight: 6 } },
              React.createElement(MaterialIcons, { name: 'share', size: 15, color: successColor }),
              React.createElement(Text, { style: { color: successColor, fontSize: 12, marginLeft: 5, fontWeight: '600' } }, 'Share')
            ),
            React.createElement(TouchableOpacity, { onPress: function() { handleDelete(study); }, style: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(239,68,68,0.15)', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 7 } },
              React.createElement(MaterialIcons, { name: 'delete-outline', size: 15, color: errorColor }),
              React.createElement(Text, { style: { color: errorColor, fontSize: 12, marginLeft: 5, fontWeight: '600' } }, 'Delete')
            )
          )
        );
      })
    ),
    React.createElement(StudyPreviewModal, { visible: previewStudy !== null, onClose: function() { setPreviewStudy(null); }, study: previewStudy, theme: theme, insetsTop: insets.top, insetsBottom: insets.bottom })
  );
};

module.exports = SavedStudiesScreen;
