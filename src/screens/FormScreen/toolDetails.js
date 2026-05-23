// Tool Details section per operation
var React = require('react');
var View = require('react-native').View;
var Text = require('react-native').Text;

var formComponents = require('../../components/FormComponents');
var SectionHeader = formComponents.SectionHeader;
var FormField = formComponents.FormField;
var DropdownField = formComponents.DropdownField;
var constants = require('../../constants');
var accentColor = constants.accentColor;
var borderColor = constants.borderColor;

var ToolDetailsSection = function(props) {
  var theme = props.theme; var tool = props.tool; var setTool = props.setTool; var operation = props.operation;
  var upd = function(k) { return function(v) { setTool(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  if (operation === 'Hobbing') {
    return React.createElement(View, null,
      React.createElement(SectionHeader, { theme: theme, title: 'Hobbing – Tool Details', icon: 'build', color: '#3B82F6' }),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Tool No', value: tool.hob_tool_no, onChange: upd('hob_tool_no') })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Starts', value: tool.hob_starts, onChange: function(v) { upd('hob_starts')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Gashes', value: tool.hob_gashes, onChange: function(v) { upd('hob_gashes')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Coating', value: tool.hob_coating, onChange: upd('hob_coating') }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Make', value: tool.hob_make, onChange: upd('hob_make') })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Hob Length (mm)', value: tool.hob_length, onChange: function(v) { upd('hob_length')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Hob Angle (°)', value: tool.hob_angle, onChange: function(v) { upd('hob_angle')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(DropdownField, { theme: theme, label: 'Direction', value: tool.hob_direction, options: ['LH', 'RH'], onChange: upd('hob_direction') }))
      )
    );
  }
  if (operation === 'Shaping') {
    return React.createElement(View, null,
      React.createElement(SectionHeader, { theme: theme, title: 'Shaping – Tool Details', icon: 'build', color: '#8B5CF6' }),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Tool No', value: tool.shp_tool_no, onChange: upd('shp_tool_no') })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Material', value: tool.shp_material, onChange: upd('shp_material') }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Coating', value: tool.shp_coating, onChange: upd('shp_coating') })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Make', value: tool.shp_make, onChange: upd('shp_make') }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Teeth', value: tool.shp_teeth, onChange: function(v) { upd('shp_teeth')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Angle (°)', value: tool.shp_angle, onChange: function(v) { upd('shp_angle')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      ),
      React.createElement(DropdownField, { theme: theme, label: 'Direction', value: tool.shp_direction, options: ['LH', 'RH'], onChange: upd('shp_direction') })
    );
  }
  if (operation === 'Shaving') {
    return React.createElement(View, null,
      React.createElement(SectionHeader, { theme: theme, title: 'Shaving – Tool Details', icon: 'build', color: '#EC4899' }),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Tool No', value: tool.sav_tool_no, onChange: upd('sav_tool_no') })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Material', value: tool.sav_material, onChange: upd('sav_material') }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Make', value: tool.sav_make, onChange: upd('sav_make') })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Type', value: tool.sav_type, onChange: upd('sav_type') }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Condition', value: tool.sav_condition, onChange: upd('sav_condition') })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Pressure Angle (°)', value: tool.sav_pressure_angle, onChange: function(v) { upd('sav_pressure_angle')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      )
    );
  }
  if (operation === 'Turning') {
    return React.createElement(View, null,
      React.createElement(SectionHeader, { theme: theme, title: 'Hard Turning – Tool Details', icon: 'build', color: '#EA580C' }),
      React.createElement(Text, { style: { color: accentColor, fontSize: 12, fontWeight: '700', marginBottom: 6 } }, 'ROUGH INSERT'),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Grade', value: tool.turn_rough_grade, onChange: upd('turn_rough_grade') })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Specification', value: tool.turn_rough_spec, onChange: upd('turn_rough_spec') }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Material', value: tool.turn_rough_material, onChange: upd('turn_rough_material') })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Supplier', value: tool.turn_rough_supplier, onChange: upd('turn_rough_supplier') }))
      ),
      React.createElement(View, { style: { height: 1, backgroundColor: borderColor, marginVertical: 8 } }),
      React.createElement(Text, { style: { color: accentColor, fontSize: 12, fontWeight: '700', marginBottom: 6 } }, 'FINISH INSERT'),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Grade', value: tool.turn_fin_grade, onChange: upd('turn_fin_grade') })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Specification', value: tool.turn_fin_spec, onChange: upd('turn_fin_spec') }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Material', value: tool.turn_fin_material, onChange: upd('turn_fin_material') })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Supplier', value: tool.turn_fin_supplier, onChange: upd('turn_fin_supplier') }))
      )
    );
  }
  // Default: grinding operations
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: operation + ' – Tool Details', icon: 'build', color: '#10B981' }),
    React.createElement(Text, { style: { color: accentColor, fontSize: 12, fontWeight: '700', marginBottom: 6 } }, 'WHEEL DETAILS'),
    React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Wheel Spec', value: tool.grind_wheel_spec, onChange: upd('grind_wheel_spec') })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Make', value: tool.grind_wheel_make, onChange: upd('grind_wheel_make') }))
    ),
    React.createElement(FormField, { theme: theme, label: 'Wheel Grade', value: tool.grind_wheel_grade, onChange: upd('grind_wheel_grade') }),
    React.createElement(View, { style: { height: 1, backgroundColor: borderColor, marginVertical: 8 } }),
    React.createElement(Text, { style: { color: accentColor, fontSize: 12, fontWeight: '700', marginBottom: 6 } }, 'DRESSING DETAILS'),
    React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Dressing Tool', value: tool.grind_dress_tool, onChange: upd('grind_dress_tool') })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Speed', value: tool.grind_dress_speed, onChange: function(v) { upd('grind_dress_speed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(FormField, { theme: theme, label: 'Dressing Frequency (pieces)', value: tool.grind_dress_freq, onChange: function(v) { upd('grind_dress_freq')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' })
  );
};

module.exports = { ToolDetailsSection: ToolDetailsSection };
