var React = require('react');
var useState = React.useState;
var View = require('react-native').View;
var Text = require('react-native').Text;
var TextInput = require('react-native').TextInput;
var TouchableOpacity = require('react-native').TouchableOpacity;
var ScrollView = require('react-native').ScrollView;
var ActivityIndicator = require('react-native').ActivityIndicator;
var KeyboardAvoidingView = require('react-native').KeyboardAvoidingView;
var Platform = require('react-native').Platform;
var Alert = require('react-native').Alert;
var MaterialIcons = require('@expo/vector-icons').MaterialIcons;
var MaterialCommunityIcons = require('@expo/vector-icons').MaterialCommunityIcons;
var useSafeAreaInsets = require('react-native-safe-area-context').useSafeAreaInsets;

var useTheme = require('../contexts/ThemeContext').useTheme;
var useApp = require('../contexts/AppContext').useApp;
var constants = require('../constants');
var primaryColor = constants.primaryColor;
var accentColor = constants.accentColor;
var errorColor = constants.errorColor;
var helpers = require('../utils/helpers');
var validateEmail = helpers.validateEmail;
var generateOTP = helpers.generateOTP;
var platformHooks = require('../hooks/platformHooks');
var useQuery = platformHooks.useQuery;

var LoginScreen = function(props) {
  var navigation = props.navigation;
  var tc = useTheme(); var theme = tc.theme;
  var appCtx = useApp();
  var insets = useSafeAreaInsets();
  var emailState = useState(''); var email = emailState[0]; var setEmail = emailState[1];
  var passState = useState(''); var password = passState[0]; var setPassword = passState[1];
  var loadingState = useState(false); var loading = loadingState[0]; var setLoading = loadingState[1];
  var errState = useState(''); var error = errState[0]; var setError = errState[1];
  var showPassState = useState(false); var showPass = showPassState[0]; var setShowPass = showPassState[1];
  var usersQuery = useQuery('users', {}, { column: 'created_at', ascending: false });
  var usersData = usersQuery.data;
  var handleLogin = function() {
    if (!email || !password) { setError('Please fill all fields'); return; }
    if (!validateEmail(email)) { setError('Invalid email format'); return; }
    setLoading(true); setError('');
    setTimeout(function() {
      setLoading(false);
      var users = usersData || [];
      var found = null;
      for (var i = 0; i < users.length; i++) { if (users[i].email && users[i].email.toLowerCase() === email.toLowerCase()) { found = users[i]; break; } }
      if (!found) { setError('No account found with this email'); return; }
      if (found.password !== password) { setError('Incorrect password'); return; }
      appCtx.setCurrentUser(found);
      navigation.replace('MainApp');
    }, 800);
  };
  var handleForgotPassword = function() {
    if (!email) { setError('Enter your email first'); return; }
    if (!validateEmail(email)) { setError('Invalid email format'); return; }
    var otp = generateOTP();
    if (Platform.OS === 'web') { window.alert('OTP for ' + email + ' is: ' + otp + ' (valid 10 min)'); }
    else { Alert.alert('OTP Sent', 'Your OTP is: ' + otp + '\n(Valid for 10 minutes)'); }
    navigation.navigate('OTPScreen', { email: email, mode: 'forgot', otp: otp });
  };
  return React.createElement(KeyboardAvoidingView, { style: { flex: 1, backgroundColor: theme.colors.background }, behavior: Platform.OS === 'ios' ? 'padding' : (Platform.OS === 'web' ? undefined : 'height') },
    React.createElement(ScrollView, { contentContainerStyle: { flexGrow: 1, justifyContent: 'center', padding: 24, paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }, keyboardShouldPersistTaps: 'handled', showsVerticalScrollIndicator: false },
      React.createElement(View, { style: { alignItems: 'center', marginBottom: 40 } },
        React.createElement(View, { style: { width: 80, height: 80, borderRadius: 20, backgroundColor: primaryColor, alignItems: 'center', justifyContent: 'center', marginBottom: 16, shadowColor: primaryColor, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 10 } },
          React.createElement(MaterialCommunityIcons, { name: 'cog-sync', size: 44, color: '#FFFFFF' })
        ),
        React.createElement(Text, { style: { fontSize: 28, fontWeight: '800', color: theme.colors.textPrimary, letterSpacing: 0.5 } }, 'TimeStudy Pro'),
        React.createElement(Text, { style: { fontSize: 14, color: theme.colors.textSecondary, marginTop: 4 } }, 'Industrial Time Study System')
      ),
      React.createElement(View, { style: { backgroundColor: theme.colors.card, borderRadius: 20, padding: 24 } },
        React.createElement(Text, { style: { fontSize: 22, fontWeight: '700', color: theme.colors.textPrimary, marginBottom: 8 } }, 'Welcome Back'),
        React.createElement(Text, { style: { fontSize: 14, color: theme.colors.textSecondary, marginBottom: 24 } }, 'Sign in to continue'),
        error ? React.createElement(View, { style: { backgroundColor: 'rgba(239,68,68,0.15)', borderRadius: 10, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: errorColor } }, React.createElement(Text, { style: { color: errorColor, fontSize: 13 } }, error)) : null,
        React.createElement(View, { style: { marginBottom: 16 } },
          React.createElement(Text, { style: { fontSize: 13, color: theme.colors.textSecondary, marginBottom: 6 } }, 'Email Address'),
          React.createElement(View, { style: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.background, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: 14 } },
            React.createElement(MaterialIcons, { name: 'email', size: 18, color: theme.colors.textSecondary }),
            React.createElement(TextInput, { value: email, onChangeText: function(t) { setEmail(t); setError(''); }, placeholder: 'your@email.com', placeholderTextColor: theme.colors.textSecondary, keyboardType: 'email-address', autoCapitalize: 'none', autoCorrect: false, style: { flex: 1, paddingVertical: 14, paddingHorizontal: 10, color: theme.colors.textPrimary, fontSize: 15 } })
          )
        ),
        React.createElement(View, { style: { marginBottom: 12 } },
          React.createElement(Text, { style: { fontSize: 13, color: theme.colors.textSecondary, marginBottom: 6 } }, 'Password'),
          React.createElement(View, { style: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.background, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: 14 } },
            React.createElement(MaterialIcons, { name: 'lock', size: 18, color: theme.colors.textSecondary }),
            React.createElement(TextInput, { value: password, onChangeText: function(t) { setPassword(t); setError(''); }, placeholder: '••••••••', placeholderTextColor: theme.colors.textSecondary, secureTextEntry: !showPass, autoCapitalize: 'none', autoCorrect: false, style: { flex: 1, paddingVertical: 14, paddingHorizontal: 10, color: theme.colors.textPrimary, fontSize: 15 } }),
            React.createElement(TouchableOpacity, { onPress: function() { setShowPass(function(p) { return !p; }); } },
              React.createElement(MaterialIcons, { name: showPass ? 'visibility-off' : 'visibility', size: 20, color: theme.colors.textSecondary })
            )
          )
        ),
        React.createElement(TouchableOpacity, { onPress: handleForgotPassword, style: { alignSelf: 'flex-end', marginBottom: 24 } },
          React.createElement(Text, { style: { color: accentColor, fontSize: 13, fontWeight: '600' } }, 'Forgot Password?')
        ),
        React.createElement(TouchableOpacity, { onPress: handleLogin, disabled: loading, style: { backgroundColor: primaryColor, borderRadius: 14, paddingVertical: 16, alignItems: 'center', justifyContent: 'center', opacity: loading ? 0.7 : 1 } },
          loading ? React.createElement(ActivityIndicator, { color: '#fff' }) : React.createElement(Text, { style: { color: '#fff', fontSize: 16, fontWeight: '700' } }, 'Sign In')
        ),
        React.createElement(View, { style: { flexDirection: 'row', justifyContent: 'center', marginTop: 24, alignItems: 'center' } },
          React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 14 } }, "Don't have an account? "),
          React.createElement(TouchableOpacity, { onPress: function() { navigation.navigate('SignUp'); } },
            React.createElement(Text, { style: { color: accentColor, fontSize: 14, fontWeight: '700' } }, 'Sign Up')
          )
        )
      )
    )
  );
};

module.exports = LoginScreen;
