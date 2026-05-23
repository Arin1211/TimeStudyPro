var React = require('react');
var useState = React.useState;
var useEffect = React.useEffect;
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
var successColor = constants.successColor;
var helpers = require('../utils/helpers');
var generateOTP = helpers.generateOTP;

var OTPScreen = function(props) {
  var navigation = props.navigation; var route = props.route;
  var params = route && route.params ? route.params : {};
  var email = params.email || ''; var empCode = params.empCode || ''; var mode = params.mode || 'signup'; var expectedOTP = params.otp || '000000';
  var tc = useTheme(); var theme = tc.theme;
  var insets = useSafeAreaInsets();
  var otpState = useState(''); var otp = otpState[0]; var setOtp = otpState[1];
  var errState = useState(''); var error = errState[0]; var setError = errState[1];
  var loadingState = useState(false); var loading = loadingState[0]; var setLoading = loadingState[1];
  var timerState = useState(30); var timer = timerState[0]; var setTimer = timerState[1];
  var canResendState = useState(false); var canResend = canResendState[0]; var setCanResend = canResendState[1];
  var currentOTPState = useState(expectedOTP); var currentOTP = currentOTPState[0]; var setCurrentOTP = currentOTPState[1];
  useEffect(function() {
    if (timer <= 0) { setCanResend(true); return; }
    var interval = setInterval(function() { setTimer(function(t) { return t > 0 ? t - 1 : 0; }); }, 1000);
    return function() { clearInterval(interval); };
  }, [timer]);
  var handleVerify = function() {
    if (!otp || otp.length !== 6) { setError('Enter 6-digit OTP'); return; }
    setLoading(true); setError('');
    setTimeout(function() {
      setLoading(false);
      if (otp !== currentOTP) { setError('Incorrect OTP. Please try again.'); return; }
      if (mode === 'signup') { navigation.navigate('CreatePasswordScreen', { email: email, empCode: empCode }); }
      else { navigation.navigate('CreatePasswordScreen', { email: email, empCode: '', mode: 'reset' }); }
    }, 600);
  };
  var handleResend = function() {
    if (!canResend) return;
    var newOTP = generateOTP(); setCurrentOTP(newOTP); setTimer(30); setCanResend(false); setError('');
    if (Platform.OS === 'web') { window.alert('New OTP: ' + newOTP); } else { Alert.alert('OTP Resent', 'New OTP: ' + newOTP); }
  };
  return React.createElement(KeyboardAvoidingView, { style: { flex: 1, backgroundColor: theme.colors.background }, behavior: Platform.OS === 'ios' ? 'padding' : (Platform.OS === 'web' ? undefined : 'height') },
    React.createElement(ScrollView, { contentContainerStyle: { flexGrow: 1, justifyContent: 'center', padding: 24, paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }, showsVerticalScrollIndicator: false },
      React.createElement(TouchableOpacity, { onPress: function() { navigation.goBack(); }, style: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 } },
        React.createElement(MaterialIcons, { name: 'arrow-back', size: 24, color: theme.colors.textPrimary }),
        React.createElement(Text, { style: { color: theme.colors.textPrimary, fontSize: 15, marginLeft: 8 } }, 'Back')
      ),
      React.createElement(View, { style: { alignItems: 'center', marginBottom: 32 } },
        React.createElement(View, { style: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(245,158,11,0.15)', alignItems: 'center', justifyContent: 'center', marginBottom: 16, borderWidth: 2, borderColor: accentColor } },
          React.createElement(MaterialIcons, { name: 'mark-email-read', size: 40, color: accentColor })
        ),
        React.createElement(Text, { style: { fontSize: 24, fontWeight: '800', color: theme.colors.textPrimary } }, 'Verify OTP'),
        React.createElement(Text, { style: { fontSize: 14, color: theme.colors.textSecondary, marginTop: 8, textAlign: 'center' } }, 'Enter the 6-digit code sent to'),
        React.createElement(Text, { style: { fontSize: 14, color: accentColor, fontWeight: '600' } }, email)
      ),
      React.createElement(View, { style: { backgroundColor: theme.colors.card, borderRadius: 20, padding: 24 } },
        error ? React.createElement(View, { style: { backgroundColor: 'rgba(239,68,68,0.15)', borderRadius: 10, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: errorColor } }, React.createElement(Text, { style: { color: errorColor, fontSize: 13 } }, error)) : null,
        React.createElement(View, { style: { marginBottom: 24 } },
          React.createElement(Text, { style: { fontSize: 13, color: theme.colors.textSecondary, marginBottom: 6 } }, 'OTP Code'),
          React.createElement(TextInput, { value: otp, onChangeText: function(t) { setOtp(t.replace(/[^0-9]/g, '').substr(0, 6)); setError(''); }, placeholder: '● ● ● ● ● ●', placeholderTextColor: theme.colors.textSecondary, keyboardType: 'numeric', maxLength: 6, style: { backgroundColor: theme.colors.background, borderRadius: 12, borderWidth: 1, borderColor: otp.length === 6 ? successColor : theme.colors.border, paddingVertical: 18, paddingHorizontal: 20, color: theme.colors.textPrimary, fontSize: 24, textAlign: 'center', letterSpacing: 8, fontWeight: '700' } })
        ),
        React.createElement(TouchableOpacity, { onPress: handleVerify, disabled: loading, style: { backgroundColor: primaryColor, borderRadius: 14, paddingVertical: 16, alignItems: 'center', opacity: loading ? 0.7 : 1, marginBottom: 16 } },
          loading ? React.createElement(ActivityIndicator, { color: '#fff' }) : React.createElement(Text, { style: { color: '#fff', fontSize: 16, fontWeight: '700' } }, 'Verify OTP')
        ),
        React.createElement(View, { style: { alignItems: 'center' } },
          canResend ?
            React.createElement(TouchableOpacity, { onPress: handleResend }, React.createElement(Text, { style: { color: accentColor, fontSize: 14, fontWeight: '600' } }, 'Resend OTP')) :
            React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 14 } }, 'Resend in ' + timer + 's')
        )
      )
    )
  );
};

module.exports = OTPScreen;
