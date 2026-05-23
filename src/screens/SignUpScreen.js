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
var useSafeAreaInsets = require('react-native-safe-area-context').useSafeAreaInsets;

var useTheme = require('../contexts/ThemeContext').useTheme;
var constants = require('../constants');
var primaryColor = constants.primaryColor;
var accentColor = constants.accentColor;
var errorColor = constants.errorColor;
var helpers = require('../utils/helpers');
var validateEmail = helpers.validateEmail;
var generateOTP = helpers.generateOTP;
var platformHooks = require('../hooks/platformHooks');
var useQuery = platformHooks.useQuery;

var SignUpScreen = function(props) {
  var navigation = props.navigation;
  var tc = useTheme(); var theme = tc.theme;
  var insets = useSafeAreaInsets();
  var emailState = useState(''); var email = emailState[0]; var setEmail = emailState[1];
  var empCodeState = useState(''); var empCode = empCodeState[0]; var setEmpCode = empCodeState[1];
  var loadingState = useState(false); var loading = loadingState[0]; var setLoading = loadingState[1];
  var errState = useState(''); var error = errState[0]; var setError = errState[1];
  var usersQuery = useQuery('users', {}, { column: 'created_at', ascending: false });
  var usersData = usersQuery.data;
  var handleSendOTP = function() {
    if (!email || !empCode) { setError('All fields are required'); return; }
    if (!validateEmail(email)) { setError('Invalid email format'); return; }
    if (!/^\d+$/.test(empCode)) { setError('Employee Code must be numeric'); return; }
    setLoading(true); setError('');
    setTimeout(function() {
      setLoading(false);
      var users = usersData || [];
      for (var i = 0; i < users.length; i++) { if (users[i].email && users[i].email.toLowerCase() === email.toLowerCase()) { setError('Email already registered'); return; } }
      var otp = generateOTP();
      if (Platform.OS === 'web') { window.alert('OTP for ' + email + ': ' + otp); }
      else { Alert.alert('OTP Sent', 'Your OTP is: ' + otp + '\n(Valid 10 minutes)'); }
      navigation.navigate('OTPScreen', { email: email, empCode: empCode, mode: 'signup', otp: otp });
    }, 800);
  };
  return React.createElement(KeyboardAvoidingView, { style: { flex: 1, backgroundColor: theme.colors.background }, behavior: Platform.OS === 'ios' ? 'padding' : (Platform.OS === 'web' ? undefined : 'height') },
    React.createElement(ScrollView, { contentContainerStyle: { flexGrow: 1, justifyContent: 'center', padding: 24, paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }, showsVerticalScrollIndicator: false },
      React.createElement(TouchableOpacity, { onPress: function() { navigation.goBack(); }, style: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 } },
        React.createElement(MaterialIcons, { name: 'arrow-back', size: 24, color: theme.colors.textPrimary }),
        React.createElement(Text, { style: { color: theme.colors.textPrimary, fontSize: 15, marginLeft: 8 } }, 'Back')
      ),
      React.createElement(View, { style: { alignItems: 'center', marginBottom: 32 } },
        React.createElement(View, { style: { width: 70, height: 70, borderRadius: 18, backgroundColor: accentColor, alignItems: 'center', justifyContent: 'center', marginBottom: 14 } },
          React.createElement(MaterialIcons, { name: 'person-add', size: 36, color: '#fff' })
        ),
        React.createElement(Text, { style: { fontSize: 26, fontWeight: '800', color: theme.colors.textPrimary } }, 'Create Account'),
        React.createElement(Text, { style: { fontSize: 14, color: theme.colors.textSecondary, marginTop: 4 } }, 'Join TimeStudy Pro today')
      ),
      React.createElement(View, { style: { backgroundColor: theme.colors.card, borderRadius: 20, padding: 24 } },
        error ? React.createElement(View, { style: { backgroundColor: 'rgba(239,68,68,0.15)', borderRadius: 10, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: errorColor } }, React.createElement(Text, { style: { color: errorColor, fontSize: 13 } }, error)) : null,
        React.createElement(View, { style: { marginBottom: 16 } },
          React.createElement(Text, { style: { fontSize: 13, color: theme.colors.textSecondary, marginBottom: 6 } }, 'Email Address *'),
          React.createElement(View, { style: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.background, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: 14 } },
            React.createElement(MaterialIcons, { name: 'email', size: 18, color: theme.colors.textSecondary }),
            React.createElement(TextInput, { value: email, onChangeText: function(t) { setEmail(t); setError(''); }, placeholder: 'your@email.com', placeholderTextColor: theme.colors.textSecondary, keyboardType: 'email-address', autoCapitalize: 'none', autoCorrect: false, style: { flex: 1, paddingVertical: 14, paddingHorizontal: 10, color: theme.colors.textPrimary, fontSize: 15 } })
          )
        ),
        React.createElement(View, { style: { marginBottom: 24 } },
          React.createElement(Text, { style: { fontSize: 13, color: theme.colors.textSecondary, marginBottom: 6 } }, 'Employee Code *'),
          React.createElement(View, { style: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.background, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: 14 } },
            React.createElement(MaterialIcons, { name: 'badge', size: 18, color: theme.colors.textSecondary }),
            React.createElement(TextInput, { value: empCode, onChangeText: function(t) { setEmpCode(t.replace(/[^0-9]/g, '')); setError(''); }, placeholder: 'e.g. 123456', placeholderTextColor: theme.colors.textSecondary, keyboardType: 'numeric', style: { flex: 1, paddingVertical: 14, paddingHorizontal: 10, color: theme.colors.textPrimary, fontSize: 15 } })
          )
        ),
        React.createElement(TouchableOpacity, { onPress: handleSendOTP, disabled: loading, style: { backgroundColor: accentColor, borderRadius: 14, paddingVertical: 16, alignItems: 'center', opacity: loading ? 0.7 : 1 } },
          loading ? React.createElement(ActivityIndicator, { color: '#fff' }) : React.createElement(Text, { style: { color: '#0F172A', fontSize: 16, fontWeight: '700' } }, 'Send OTP')
        ),
        React.createElement(View, { style: { flexDirection: 'row', justifyContent: 'center', marginTop: 20, alignItems: 'center' } },
          React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 14 } }, 'Already registered? '),
          React.createElement(TouchableOpacity, { onPress: function() { navigation.goBack(); } },
            React.createElement(Text, { style: { color: primaryColor, fontSize: 14, fontWeight: '700' } }, 'Login')
          )
        )
      )
    )
  );
};

module.exports = SignUpScreen;
