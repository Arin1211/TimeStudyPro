// Shared form helper components: SectionHeader, FormField, DropdownField
var React = require('react');
var useState = React.useState;
var View = require('react-native').View;
var Text = require('react-native').Text;
var TextInput = require('react-native').TextInput;
var TouchableOpacity = require('react-native').TouchableOpacity;
var ScrollView = require('react-native').ScrollView;
var MaterialIcons = require('@expo/vector-icons').MaterialIcons;

var constants = require('../constants');
var primaryColor = constants.primaryColor;

var SectionHeader = function(props) {
  var theme = props.theme; var title = props.title; var icon = props.icon; var color = props.color || primaryColor;
  return React.createElement(View, { style: { flexDirection: 'row', alignItems: 'center', marginBottom: 14, marginTop: 4 } },
    React.createElement(View, { style: { width: 4, height: 22, backgroundColor: color, borderRadius: 2, marginRight: 10 } }),
    React.createElement(MaterialIcons, { name: icon || 'settings', size: 20, color: color }),
    React.createElement(Text, { style: { fontSize: 15, fontWeight: '700', color: theme.colors.textPrimary, marginLeft: 8, flex: 1 } }, title)
  );
};

var FormField = function(props) {
  var theme = props.theme; var label = props.label; var value = props.value; var onChange = props.onChange;
  var placeholder = props.placeholder; var keyboardType = props.keyboardType || 'default';
  var editable = props.editable !== false; var multiline = props.multiline || false;
  return React.createElement(View, { style: { marginBottom: 10 } },
    React.createElement(Text, { style: { fontSize: 12, color: theme.colors.textSecondary, marginBottom: 4, fontWeight: '500' } }, label),
    React.createElement(TextInput, {
      value: String(value || ''),
      onChangeText: onChange,
      placeholder: placeholder || label,
      placeholderTextColor: theme.colors.textSecondary,
      keyboardType: keyboardType,
      editable: editable,
      multiline: multiline,
      numberOfLines: multiline ? 3 : 1,
      textAlignVertical: multiline ? 'top' : 'center',
      style: {
        backgroundColor: editable ? theme.colors.background : 'rgba(148,163,184,0.1)',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: theme.colors.border,
        paddingHorizontal: 12,
        paddingVertical: 11,
        color: editable ? theme.colors.textPrimary : theme.colors.textSecondary,
        fontSize: 14,
        minHeight: multiline ? 70 : undefined
      }
    })
  );
};

var DropdownField = function(props) {
  var theme = props.theme; var label = props.label; var value = props.value;
  var options = props.options; var onChange = props.onChange;
  var showState = useState(false); var show = showState[0]; var setShow = showState[1];
  return React.createElement(View, { style: { marginBottom: 10 } },
    React.createElement(Text, { style: { fontSize: 12, color: theme.colors.textSecondary, marginBottom: 4, fontWeight: '500' } }, label),
    React.createElement(TouchableOpacity, {
      onPress: function() { setShow(function(p) { return !p; }); },
      style: { backgroundColor: theme.colors.background, borderRadius: 10, borderWidth: 1, borderColor: theme.colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 11 }
    },
      React.createElement(Text, { style: { flex: 1, color: value ? theme.colors.textPrimary : theme.colors.textSecondary, fontSize: 14 } }, value || 'Select...'),
      React.createElement(MaterialIcons, { name: show ? 'keyboard-arrow-up' : 'keyboard-arrow-down', size: 20, color: theme.colors.textSecondary })
    ),
    show ? React.createElement(View, { style: { backgroundColor: theme.colors.card, borderRadius: 10, borderWidth: 1, borderColor: theme.colors.border, marginTop: 2, zIndex: 100, maxHeight: 180 } },
      React.createElement(ScrollView, { nestedScrollEnabled: true, showsVerticalScrollIndicator: false },
        options.map(function(opt, i) {
          return React.createElement(TouchableOpacity, {
            key: String(i),
            onPress: function() { onChange(opt); setShow(false); },
            style: { padding: 13, borderBottomWidth: i < options.length - 1 ? 1 : 0, borderBottomColor: theme.colors.border, backgroundColor: value === opt ? 'rgba(30,64,175,0.15)' : 'transparent' }
          },
            React.createElement(Text, { style: { color: value === opt ? primaryColor : theme.colors.textPrimary, fontSize: 14, fontWeight: value === opt ? '700' : '400' } }, opt)
          );
        })
      )
    ) : null
  );
};

module.exports = { SectionHeader: SectionHeader, FormField: FormField, DropdownField: DropdownField };
