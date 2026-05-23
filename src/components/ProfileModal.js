var React = require('react');
var useState = React.useState;
var useEffect = React.useEffect;
var View = require('react-native').View;
var Text = require('react-native').Text;
var TextInput = require('react-native').TextInput;
var TouchableOpacity = require('react-native').TouchableOpacity;
var ScrollView = require('react-native').ScrollView;
var Modal = require('react-native').Modal;
var Image = require('react-native').Image;
var MaterialIcons = require('@expo/vector-icons').MaterialIcons;

var useApp = require('../contexts/AppContext').useApp;
var constants = require('../constants');
var primaryColor = constants.primaryColor;
var accentColor = constants.accentColor;
var errorColor = constants.errorColor;
var platformHooks = require('../hooks/platformHooks');
var useCamera = platformHooks.useCamera;
var useMutation = platformHooks.useMutation;

var ProfileModal = function(props) {
  var visible = props.visible; var onClose = props.onClose; var theme = props.theme;
  var insetsTop = props.insetsTop; var insetsBottom = props.insetsBottom;
  var appCtx = useApp();
  var cameraHook = useCamera(); var takePhoto = cameraHook.takePhoto; var pickImage = cameraHook.pickImage; var photo = cameraHook.photo;
  var nameState = useState(appCtx.currentUser ? appCtx.currentUser.full_name || '' : ''); var name = nameState[0]; var setName = nameState[1];
  var phoneState = useState(appCtx.currentUser ? appCtx.currentUser.phone || '' : ''); var phone = phoneState[0]; var setPhone = phoneState[1];
  var deptState = useState(appCtx.currentUser ? appCtx.currentUser.department || '' : ''); var dept = deptState[0]; var setDept = deptState[1];
  var imgState = useState(appCtx.currentUser ? appCtx.currentUser.profile_image : null); var profileImg = imgState[0]; var setProfileImg = imgState[1];
  var showImgOptionsState = useState(false); var showImgOptions = showImgOptionsState[0]; var setShowImgOptions = showImgOptionsState[1];
  var updateUserMut = useMutation('users', 'update'); var updateUser = updateUserMut.mutate;
  useEffect(function() { if (photo && photo.uri) { setProfileImg(photo.uri); } }, [photo]);
  useEffect(function() {
    if (visible && appCtx.currentUser) {
      setName(appCtx.currentUser.full_name || '');
      setPhone(appCtx.currentUser.phone || '');
      setDept(appCtx.currentUser.department || '');
      setProfileImg(appCtx.currentUser.profile_image);
    }
  }, [visible]);
  var handleSave = function() {
    if (!appCtx.currentUser) return;
    var updated = Object.assign({}, appCtx.currentUser, { full_name: name, phone: phone, department: dept, profile_image: profileImg });
    updateUser({ id: appCtx.currentUser.id, data: { full_name: name, phone: phone, department: dept, profile_image: profileImg } })
      .then(function() { appCtx.setCurrentUser(updated); onClose(); });
  };
  var fields = [
    { label: 'Full Name', value: name, setter: setName, placeholder: 'Enter your full name', key: 'fn', icon: 'person', keyboardType: 'default', autoCapitalize: 'words' },
    { label: 'Phone Number', value: phone, setter: function(t) { setPhone(t.replace(/[^0-9+\-() ]/g, '')); }, placeholder: '+91 XXXXXXXXXX', key: 'ph', icon: 'phone', keyboardType: 'phone-pad', autoCapitalize: 'none' },
    { label: 'Department / Role', value: dept, setter: setDept, placeholder: 'e.g. Production Engineering', key: 'dp', icon: 'business', keyboardType: 'default', autoCapitalize: 'words' }
  ];
  return React.createElement(Modal, { visible: visible, transparent: true, animationType: 'slide', onRequestClose: onClose },
    React.createElement(View, { style: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', marginTop: insetsTop } },
      React.createElement(View, { style: { flex: 1, maxHeight: '90%', marginTop: 'auto', backgroundColor: theme.colors.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: insetsBottom + 24 } },
        React.createElement(View, { style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 } },
          React.createElement(Text, { style: { fontSize: 20, fontWeight: '700', color: theme.colors.textPrimary } }, 'My Profile'),
          React.createElement(TouchableOpacity, { onPress: onClose }, React.createElement(MaterialIcons, { name: 'close', size: 26, color: theme.colors.textSecondary }))
        ),
        React.createElement(ScrollView, { showsVerticalScrollIndicator: false },
          React.createElement(View, { style: { alignItems: 'center', marginBottom: 24 } },
            React.createElement(TouchableOpacity, { onPress: function() { setShowImgOptions(true); } },
              profileImg ?
                React.createElement(Image, { source: { uri: profileImg }, style: { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: primaryColor } }) :
                React.createElement(View, { style: { width: 90, height: 90, borderRadius: 45, backgroundColor: primaryColor, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: accentColor } },
                  React.createElement(MaterialIcons, { name: 'person', size: 48, color: '#fff' })
                ),
              React.createElement(View, { style: { position: 'absolute', bottom: 0, right: 0, backgroundColor: accentColor, borderRadius: 12, padding: 5 } },
                React.createElement(MaterialIcons, { name: 'camera-alt', size: 16, color: '#0F172A' })
              )
            ),
            React.createElement(Text, { style: { color: theme.colors.textPrimary, fontSize: 18, fontWeight: '700', marginTop: 12 } }, appCtx.currentUser ? appCtx.currentUser.email || '' : ''),
            React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 13 } }, appCtx.currentUser ? 'EMP: ' + (appCtx.currentUser.employee_code || '') : '')
          ),
          fields.map(function(field) {
            return React.createElement(View, { key: field.key, style: { marginBottom: 16 } },
              React.createElement(Text, { style: { fontSize: 12, color: theme.colors.textSecondary, marginBottom: 5 } }, field.label),
              React.createElement(View, { style: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.background, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: 14 } },
                React.createElement(MaterialIcons, { name: field.icon, size: 18, color: theme.colors.textSecondary }),
                React.createElement(TextInput, { value: field.value, onChangeText: field.setter, placeholder: field.placeholder, placeholderTextColor: theme.colors.textSecondary, keyboardType: field.keyboardType, autoCapitalize: field.autoCapitalize, style: { flex: 1, paddingVertical: 13, paddingHorizontal: 10, color: theme.colors.textPrimary, fontSize: 15 } })
              )
            );
          }),
          React.createElement(TouchableOpacity, { onPress: handleSave, style: { backgroundColor: primaryColor, borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginTop: 8, marginBottom: 8 } },
            React.createElement(Text, { style: { color: '#fff', fontSize: 16, fontWeight: '700' } }, 'Save Profile')
          )
        ),
        showImgOptions ? React.createElement(View, { style: { position: 'absolute', bottom: insetsBottom + 20, left: 24, right: 24, backgroundColor: theme.colors.background, borderRadius: 16, padding: 8, borderWidth: 1, borderColor: theme.colors.border } },
          React.createElement(TouchableOpacity, { onPress: function() { setShowImgOptions(false); takePhoto(); }, style: { flexDirection: 'row', alignItems: 'center', padding: 16 } },
            React.createElement(MaterialIcons, { name: 'camera-alt', size: 22, color: primaryColor }),
            React.createElement(Text, { style: { color: theme.colors.textPrimary, fontSize: 15, marginLeft: 12 } }, 'Take Photo')
          ),
          React.createElement(TouchableOpacity, { onPress: function() { setShowImgOptions(false); pickImage({ allowsEditing: true }); }, style: { flexDirection: 'row', alignItems: 'center', padding: 16 } },
            React.createElement(MaterialIcons, { name: 'photo-library', size: 22, color: primaryColor }),
            React.createElement(Text, { style: { color: theme.colors.textPrimary, fontSize: 15, marginLeft: 12 } }, 'Choose from Gallery')
          ),
          React.createElement(TouchableOpacity, { onPress: function() { setShowImgOptions(false); }, style: { flexDirection: 'row', alignItems: 'center', padding: 16 } },
            React.createElement(MaterialIcons, { name: 'close', size: 22, color: errorColor }),
            React.createElement(Text, { style: { color: errorColor, fontSize: 15, marginLeft: 12 } }, 'Cancel')
          )
        ) : null
      )
    )
  );
};

module.exports = ProfileModal;
