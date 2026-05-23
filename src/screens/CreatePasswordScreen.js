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
var MaterialIcons = require('@expo/vector-icons').MaterialIcons;
var useSafeAreaInsets = require('react-native-safe-area-context').useSafeAreaInsets;

var useTheme = require('../contexts/ThemeContext').useTheme;
var constants = require('../constants');
var errorColor = constants.errorColor;
var successColor = constants.successColor;
var helpers = require('../utils/helpers');
var validatePassword = helpers.validatePassword;
var makeId = helpers.makeId;
var platformHooks = require('../hooks/platformHooks');
var useQuery = platformHooks.useQuery;
var useMutation = platformHooks.useMutation;

var CreatePasswordScreen = function(props) {
  var navigation = props.navigation; var route = props.route;
  var params = route && route.params ? route.params : {};
  var email = params.email || ''; var empCode = params.empCode || ''; var mode = params.mode || 'signup';
  var tc = useTheme(); var theme = tc.theme;
  var insets = useSafeAreaInsets();
  var passState = useState(''); var password = passState[0]; var setPassword = passState[1];
  var confirmState = useState(''); var confirmPass = confirmState[0]; var setConfirmPass = confirmState[1];
  var errState = useState(''); var error = errState[0]; var setError = errState[1];
  var loadingState = useState(false); var loading = loadingState[0]; var setLoading = loadingState[1];
  var showPass1State = useState(false); var showPass1 = showPass1State[0]; var setShowPass1 = showPass1State[1];
  var showPass2State = useState(false); var showPass2 = showPass2State[0]; var setShowPass2 = showPass2State[1];
  var insertUserMut = useMutation('users', 'insert'); var insertUser = insertUserMut.mutate;
  var updateUserMut = useMutation('users', 'update'); var updateUser = updateUserMut.mutate;
  var usersQuery = useQuery('users', {}, { column: 'created_at', ascending: false }); var usersData = usersQuery.data;
  var rules = [
    { label: 'Min 8 characters', ok: password.length >= 8 },
    { label: 'Contains a number', ok: /[0-9]/.test(password) },
    { label: 'Contains special character', ok: /[^a-zA-Z0-9]/.test(password) }
  ];
  var handleCreate = function() {
    if (!password || !confirmPass) { setError('Fill all fields'); return; }
    if (!validatePassword(password)) { setError('Password does not meet requirements'); return; }
    if (password !== confirmPass) { setError('Passwords do not match'); return; }
    setLoading(true); setError('');
    setTimeout(function() {
      setLoading(false);
      if (mode === 'reset') {
        var users = usersData || []; var found = null;
        for (var i = 0; i < users.length; i++) { if (users[i].email && users[i].email.toLowerCase() === email.toLowerCase()) { found = users[i]; break; } }
        if (found) { updateUser({ id: found.id, data: { password: password } }).then(function() { navigation.navigate('SuccessScreen', { mode: 'reset' }); }); }
        else { setError('User not found'); }
      } else {
        insertUser({ id: makeId(), email: email.toLowerCase(), employee_code: empCode, password: password, full_name: '', phone: '', department: '', profile_image: null, created_at: Date.now() })
          .then(function() { navigation.navigate('SuccessScreen', { mode: 'signup' }); })
          .catch(function(e) { setError(e.message || 'Error creating account'); });
      }
    }, 800);
  };
  return React.createElement(KeyboardAvoidingView, { style: { flex: 1, backgroundColor: theme.colors.background }, behavior: Platform.OS === 'ios' ? 'padding' : (Platform.OS === 'web' ? undefined : 'height') },
    React.createElement(ScrollView, { contentContainerStyle: { flexGrow: 1, justifyContent: 'center', padding: 24, paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }, showsVerticalScrollIndicator: false },
      React.createElement(View, { style: { alignItems: 'center', marginBottom: 32 } },
        React.createElement(View, { style: { width: 70, height: 70, borderRadius: 18, backgroundColor: successColor, alignItems: 'center', justifyContent: 'center', marginBottom: 14 } },
          React.createElement(MaterialIcons, { name: 'lock-reset', size: 36, color: '#fff' })
        ),
        React.createElement(Text, { style: { fontSize: 24, fontWeight: '800', color: theme.colors.textPrimary } }, mode === 'reset' ? 'Reset Password' : 'Create Password'),
        React.createElement(Text, { style: { fontSize: 14, color: theme.colors.textSecondary, marginTop: 4 } }, 'Set a strong password for your account')
      ),
      React.createElement(View, { style: { backgroundColor: theme.colors.card, borderRadius: 20, padding: 24 } },
        error ? React.createElement(View, { style: { backgroundColor: 'rgba(239,68,68,0.15)', borderRadius: 10, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: errorColor } }, React.createElement(Text, { style: { color: errorColor, fontSize: 13 } }, error)) : null,
        React.createElement(View, { style: { marginBottom: 16 } },
          React.createElement(Text, { style: { fontSize: 13, color: theme.colors.textSecondary, marginBottom: 6 } }, 'New Password'),
          React.createElement(View, { style: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.background, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: 14 } },
            React.createElement(MaterialIcons, { name: 'lock', size: 18, color: theme.colors.textSecondary }),
            React.createElement(TextInput, { value: password, onChangeText: function(t) { setPassword(t); setError(''); }, placeholder: 'Create password', placeholderTextColor: theme.colors.textSecondary, secureTextEntry: !showPass1, autoCapitalize: 'none', autoCorrect: false, style: { flex: 1, paddingVertical: 14, paddingHorizontal: 10, color: theme.colors.textPrimary, fontSize: 15 } }),
            React.createElement(TouchableOpacity, { onPress: function() { setShowPass1(function(p) { return !p; }); } }, React.createElement(MaterialIcons, { name: showPass1 ? 'visibility-off' : 'visibility', size: 20, color: theme.colors.textSecondary }))
          )
        ),
        React.createElement(View, { style: { backgroundColor: theme.colors.background, borderRadius: 10, padding: 12, marginBottom: 16 } },
          rules.map(function(rule, i) {
            return React.createElement(View, { key: String(i), style: { flexDirection: 'row', alignItems: 'center', marginBottom: i < rules.length - 1 ? 6 : 0 } },
              React.createElement(MaterialIcons, { name: rule.ok ? 'check-circle' : 'radio-button-unchecked', size: 16, color: rule.ok ? successColor : theme.colors.textSecondary }),
              React.createElement(Text, { style: { color: rule.ok ? successColor : theme.colors.textSecondary, fontSize: 12, marginLeft: 8 } }, rule.label)
            );
          })
        ),
        React.createElement(View, { style: { marginBottom: 24 } },
          React.createElement(Text, { style: { fontSize: 13, color: theme.colors.textSecondary, marginBottom: 6 } }, 'Confirm Password'),
          React.createElement(View, { style: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.background, borderRadius: 12, borderWidth: 1, borderColor: confirmPass && confirmPass === password ? successColor : theme.colors.border, paddingHorizontal: 14 } },
            React.createElement(MaterialIcons, { name: 'lock-outline', size: 18, color: theme.colors.textSecondary }),
            React.createElement(TextInput, { value: confirmPass, onChangeText: function(t) { setConfirmPass(t); setError(''); }, placeholder: 'Confirm password', placeholderTextColor: theme.colors.textSecondary, secureTextEntry: !showPass2, autoCapitalize: 'none', autoCorrect: false, style: { flex: 1, paddingVertical: 14, paddingHorizontal: 10, color: theme.colors.textPrimary, fontSize: 15 } }),
            React.createElement(TouchableOpacity, { onPress: function() { setShowPass2(function(p) { return !p; }); } }, React.createElement(MaterialIcons, { name: showPass2 ? 'visibility-off' : 'visibility', size: 20, color: theme.colors.textSecondary }))
          )
        ),
        React.createElement(TouchableOpacity, { onPress: handleCreate, disabled: loading, style: { backgroundColor: successColor, borderRadius: 14, paddingVertical: 16, alignItems: 'center', opacity: loading ? 0.7 : 1 } },
          loading ? React.createElement(ActivityIndicator, { color: '#fff' }) : React.createElement(Text, { style: { color: '#fff', fontSize: 16, fontWeight: '700' } }, mode === 'reset' ? 'Reset Password' : 'Create Account')
        )
      )
    )
  );
};

module.exports = CreatePasswordScreen;
