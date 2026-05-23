var React = require('react');
var useEffect = React.useEffect;
var View = require('react-native').View;
var Text = require('react-native').Text;
var ActivityIndicator = require('react-native').ActivityIndicator;
var MaterialIcons = require('@expo/vector-icons').MaterialIcons;
var useSafeAreaInsets = require('react-native-safe-area-context').useSafeAreaInsets;

var useTheme = require('../contexts/ThemeContext').useTheme;
var constants = require('../constants');
var accentColor = constants.accentColor;
var successColor = constants.successColor;

var SuccessScreen = function(props) {
  var navigation = props.navigation; var route = props.route;
  var params = route && route.params ? route.params : {};
  var mode = params.mode || 'signup';
  var tc = useTheme(); var theme = tc.theme;
  var insets = useSafeAreaInsets();
  useEffect(function() {
    var t = setTimeout(function() { navigation.replace('Login'); }, 3000);
    return function() { clearTimeout(t); };
  }, []);
  return React.createElement(View, { style: { flex: 1, backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center', padding: 24, paddingTop: insets.top } },
    React.createElement(View, { style: { alignItems: 'center' } },
      React.createElement(View, { style: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(16,185,129,0.15)', alignItems: 'center', justifyContent: 'center', marginBottom: 24, borderWidth: 3, borderColor: successColor } },
        React.createElement(MaterialIcons, { name: 'check', size: 60, color: successColor })
      ),
      React.createElement(Text, { style: { fontSize: 26, fontWeight: '800', color: theme.colors.textPrimary, textAlign: 'center' } }, mode === 'reset' ? 'Password Reset!' : 'Account Created Successfully!'),
      React.createElement(Text, { style: { fontSize: 15, color: theme.colors.textSecondary, marginTop: 12, textAlign: 'center' } }, 'Redirecting to login...'),
      React.createElement(ActivityIndicator, { color: accentColor, style: { marginTop: 24 } })
    )
  );
};

module.exports = SuccessScreen;
