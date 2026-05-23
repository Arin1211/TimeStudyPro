var React = require('react');
var useState = React.useState;
var View = require('react-native').View;
var Text = require('react-native').Text;
var TouchableOpacity = require('react-native').TouchableOpacity;
var ScrollView = require('react-native').ScrollView;
var Image = require('react-native').Image;
var Platform = require('react-native').Platform;
var Alert = require('react-native').Alert;
var MaterialIcons = require('@expo/vector-icons').MaterialIcons;
var MaterialCommunityIcons = require('@expo/vector-icons').MaterialCommunityIcons;
var useSafeAreaInsets = require('react-native-safe-area-context').useSafeAreaInsets;

var useTheme = require('../contexts/ThemeContext').useTheme;
var useApp = require('../contexts/AppContext').useApp;
var ProfileModal = require('../components/ProfileModal');
var constants = require('../constants');
var primaryColor = constants.primaryColor;
var accentColor = constants.accentColor;
var errorColor = constants.errorColor;
var HEADER_HEIGHT = constants.HEADER_HEIGHT;
var WINDOW_WIDTH = constants.WINDOW_WIDTH;
var WINDOW_HEIGHT = constants.WINDOW_HEIGHT;
var OPERATIONS = constants.OPERATIONS;
var platformHooks = require('../hooks/platformHooks');
var useQuery = platformHooks.useQuery;

var HomeScreen = function(props) {
  var navigation = props.navigation;
  var tc = useTheme(); var theme = tc.theme; var darkMode = tc.darkMode; var toggleDarkMode = tc.toggleDarkMode;
  var appCtx = useApp();
  var insets = useSafeAreaInsets();
  var showMenuState = useState(false); var showMenu = showMenuState[0]; var setShowMenu = showMenuState[1];
  var showProfileState = useState(false); var showProfile = showProfileState[0]; var setShowProfile = showProfileState[1];
  var studiesQuery = useQuery('studies', {}, { column: 'created_at', ascending: false }); var studiesData = studiesQuery.data;
  var studyCount = studiesData ? studiesData.length : 0;
  var user = appCtx.currentUser;
  var displayName = user ? (user.full_name || user.email || 'User') : 'User';
  var empCode = user ? (user.employee_code || '') : '';
  var profileImg = user ? user.profile_image : null;
  var handleLogout = function() {
    if (Platform.OS === 'web') {
      if (window.confirm('Are you sure you want to logout?')) { appCtx.setCurrentUser(null); navigation.replace('Login'); }
    } else {
      Alert.alert('Logout', 'Are you sure you want to logout?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: function() { appCtx.setCurrentUser(null); navigation.replace('Login'); } }
      ]);
    }
  };
  var scrollH = Platform.OS === 'web' ? undefined : (WINDOW_HEIGHT - HEADER_HEIGHT - insets.top - insets.bottom);
  var menuItems = [
    { icon: 'folder-open', label: 'Saved Studies', badge: String(studyCount), onPress: function() { setShowMenu(false); navigation.navigate('SavedStudies'); } },
    { icon: 'logout', label: 'Logout', badge: null, onPress: function() { setShowMenu(false); handleLogout(); } },
    { icon: 'close', label: 'Close', badge: null, onPress: function() { setShowMenu(false); } }
  ];
  return React.createElement(View, { style: { flex: 1, backgroundColor: theme.colors.background } },
    React.createElement(View, { style: { height: HEADER_HEIGHT + insets.top, paddingTop: insets.top, backgroundColor: theme.colors.card, borderBottomWidth: 1, borderBottomColor: theme.colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 } },
      React.createElement(TouchableOpacity, { onPress: function() { setShowProfile(true); }, style: { flexDirection: 'row', alignItems: 'center', flex: 1 } },
        profileImg ?
          React.createElement(Image, { source: { uri: profileImg }, style: { width: 42, height: 42, borderRadius: 21, borderWidth: 2, borderColor: accentColor } }) :
          React.createElement(View, { style: { width: 42, height: 42, borderRadius: 21, backgroundColor: primaryColor, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: accentColor } },
            React.createElement(MaterialIcons, { name: 'person', size: 24, color: '#fff' })
          ),
        React.createElement(View, { style: { marginLeft: 10 } },
          React.createElement(Text, { style: { color: theme.colors.textPrimary, fontSize: 15, fontWeight: '700' }, numberOfLines: 1 }, displayName),
          React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 12 } }, 'EMP: ' + empCode)
        )
      ),
      React.createElement(View, { style: { flexDirection: 'row', alignItems: 'center', gap: 8 } },
        React.createElement(TouchableOpacity, { onPress: toggleDarkMode, style: { padding: 8, borderRadius: 10, backgroundColor: theme.colors.background } },
          React.createElement(MaterialIcons, { name: darkMode ? 'light-mode' : 'dark-mode', size: 22, color: accentColor })
        ),
        React.createElement(TouchableOpacity, { onPress: function() { setShowMenu(function(p) { return !p; }); }, style: { padding: 8, borderRadius: 10, backgroundColor: theme.colors.background } },
          React.createElement(MaterialIcons, { name: 'menu', size: 26, color: theme.colors.textPrimary })
        )
      )
    ),
    showMenu ? React.createElement(View, { style: { position: 'absolute', top: HEADER_HEIGHT + insets.top + 4, right: 16, backgroundColor: theme.colors.card, borderRadius: 14, borderWidth: 1, borderColor: theme.colors.border, zIndex: 999, minWidth: 220, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 20 } },
      menuItems.map(function(item, i) {
        return React.createElement(TouchableOpacity, { key: String(i), onPress: item.onPress, style: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: i < 2 ? 1 : 0, borderBottomColor: theme.colors.border } },
          React.createElement(MaterialIcons, { name: item.icon, size: 22, color: i === 1 ? errorColor : theme.colors.textPrimary }),
          React.createElement(Text, { style: { color: i === 1 ? errorColor : theme.colors.textPrimary, fontSize: 15, marginLeft: 12, flex: 1 } }, item.label),
          item.badge ? React.createElement(View, { style: { backgroundColor: primaryColor, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 } },
            React.createElement(Text, { style: { color: '#fff', fontSize: 12, fontWeight: '700' } }, item.badge)
          ) : null
        );
      })
    ) : null,
    showMenu ? React.createElement(TouchableOpacity, { onPress: function() { setShowMenu(false); }, style: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 998 }, activeOpacity: 1 }) : null,
    React.createElement(ScrollView, { style: Platform.OS === 'web' ? { flex: 1 } : { height: scrollH }, contentContainerStyle: { padding: 16, paddingBottom: insets.bottom + 24 }, showsVerticalScrollIndicator: false },
      React.createElement(View, { style: { marginBottom: 20 } },
        React.createElement(Text, { style: { fontSize: 22, fontWeight: '800', color: theme.colors.textPrimary } }, 'Select Operation'),
        React.createElement(Text, { style: { fontSize: 14, color: theme.colors.textSecondary, marginTop: 4 } }, 'VE Commercial Vehicle Limited – Time Study System')
      ),
      React.createElement(View, { style: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' } },
        OPERATIONS.map(function(op) {
          return React.createElement(TouchableOpacity, {
            key: op.key,
            onPress: function() { navigation.navigate('FormScreen', { operation: op.key }); },
            style: { width: (WINDOW_WIDTH - 48) / 2, backgroundColor: theme.colors.card, borderRadius: 18, marginBottom: 14, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.border }
          },
            React.createElement(Image, { source: { uri: op.image }, style: { width: '100%', height: 100, opacity: 0.7 }, resizeMode: 'cover' }),
            React.createElement(View, { style: { position: 'absolute', top: 0, left: 0, right: 0, height: 100, backgroundColor: 'rgba(0,0,0,0.45)', borderTopLeftRadius: 18, borderTopRightRadius: 18, alignItems: 'center', justifyContent: 'center' } },
              React.createElement(MaterialCommunityIcons, { name: op.icon, size: 44, color: op.color })
            ),
            React.createElement(View, { style: { padding: 12 } },
              React.createElement(Text, { style: { color: theme.colors.textPrimary, fontSize: 14, fontWeight: '700', textAlign: 'center' } }, op.label),
              React.createElement(View, { style: { width: 30, height: 3, backgroundColor: op.color, borderRadius: 2, alignSelf: 'center', marginTop: 6 } })
            )
          );
        })
      )
    ),
    React.createElement(ProfileModal, { visible: showProfile, onClose: function() { setShowProfile(false); }, theme: theme, insetsTop: insets.top, insetsBottom: insets.bottom })
  );
};

module.exports = HomeScreen;
