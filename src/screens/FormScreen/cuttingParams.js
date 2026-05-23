// Operation-specific Cutting Parameter components
var React = require('react');
var View = require('react-native').View;
var Text = require('react-native').Text;

var formComponents = require('../../components/FormComponents');
var SectionHeader = formComponents.SectionHeader;
var FormField = formComponents.FormField;
var DropdownField = formComponents.DropdownField;
var constants = require('../../constants');
var accentColor = constants.accentColor;
var textSecondary = constants.textSecondary;
var borderColor = constants.borderColor;

var HobbingCuttingParams = function(props) {
  var theme = props.theme; var cutting = props.cutting; var setCutting = props.setCutting;
  var upd = function(k) { return function(v) { setCutting(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var renderCutParams = function(prefix) {
    return React.createElement(View, null,
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'RPM', value: cutting[prefix + '_rpm'], onChange: function(v) { upd(prefix + '_rpm')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Radial Feed', value: cutting[prefix + '_radial'], onChange: function(v) { upd(prefix + '_radial')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Axial Feed', value: cutting[prefix + '_axial'], onChange: function(v) { upd(prefix + '_axial')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Depth of Cut', value: cutting[prefix + '_doc'], onChange: function(v) { upd(prefix + '_doc')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Cutting Width', value: cutting[prefix + '_cw'], onChange: function(v) { upd(prefix + '_cw')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Cycle Type', value: cutting[prefix + '_cycle'], onChange: upd(prefix + '_cycle') }))
      )
    );
  };
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'Hobbing – Cutting Parameters', icon: 'tune', color: '#3B82F6' }),
    React.createElement(Text, { style: { color: textSecondary, fontSize: 12, marginBottom: 8, fontWeight: '600' } }, 'FIRST CUT'),
    renderCutParams('first'),
    React.createElement(DropdownField, { theme: theme, label: 'Second Cut', value: cutting.hob_2nd_cut, options: ['NA', 'Enabled'], onChange: upd('hob_2nd_cut') }),
    cutting.hob_2nd_cut === 'Enabled' ? React.createElement(View, null,
      React.createElement(Text, { style: { color: textSecondary, fontSize: 12, marginBottom: 8, marginTop: 4, fontWeight: '600' } }, 'SECOND CUT'),
      renderCutParams('second')
    ) : null
  );
};

var ShapingCuttingParams = function(props) {
  var theme = props.theme; var cutting = props.cutting; var setCutting = props.setCutting;
  var upd = function(k) { return function(v) { setCutting(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var renderCutRow = function(prefix, title, visible) {
    if (!visible) return null;
    return React.createElement(View, { key: prefix },
      React.createElement(Text, { style: { color: accentColor, fontSize: 12, fontWeight: '700', marginBottom: 6, marginTop: 4 } }, title),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'RPM / Cutting Speed', value: cutting[prefix + '_rpm'] || '', onChange: function(v) { upd(prefix + '_rpm')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Radial Feed', value: cutting[prefix + '_radial'] || '', onChange: function(v) { upd(prefix + '_radial')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Rotary Feed', value: cutting[prefix + '_rotary'] || '', onChange: function(v) { upd(prefix + '_rotary')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Cutting Width', value: cutting[prefix + '_cw'] || '', onChange: function(v) { upd(prefix + '_cw')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      ),
      React.createElement(DropdownField, { theme: theme, label: 'Cycle Type', value: cutting[prefix + '_cycle'] || 'Taper', options: ['Taper', 'Straight'], onChange: upd(prefix + '_cycle') })
    );
  };
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'Shaping – Cutting Parameters', icon: 'tune', color: '#8B5CF6' }),
    renderCutRow('shp_1', '1ST CUT', true),
    React.createElement(DropdownField, { theme: theme, label: 'Second Cut', value: cutting.shp_2nd, options: ['NA', 'Enabled'], onChange: upd('shp_2nd') }),
    renderCutRow('shp_2', '2ND CUT', cutting.shp_2nd === 'Enabled'),
    cutting.shp_2nd === 'Enabled' ? React.createElement(DropdownField, { theme: theme, label: 'Third Cut', value: cutting.shp_3rd, options: ['NA', 'Enabled'], onChange: upd('shp_3rd') }) : null,
    renderCutRow('shp_3', '3RD CUT', cutting.shp_2nd === 'Enabled' && cutting.shp_3rd === 'Enabled'),
    renderCutRow('shp_ideal', 'IDEAL CUT', true)
  );
};

var ShavingCuttingParams = function(props) {
  var theme = props.theme; var cutting = props.cutting; var setCutting = props.setCutting;
  var upd = function(k) { return function(v) { setCutting(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'Shaving – Cutting Parameters', icon: 'tune', color: '#EC4899' }),
    React.createElement(FormField, { theme: theme, label: 'Cut Type', value: cutting.sav_cut_type, onChange: upd('sav_cut_type') }),
    React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Cutter RPM', value: cutting.sav_rpm, onChange: function(v) { upd('sav_rpm')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'No of Cuts', value: cutting.sav_cuts, onChange: function(v) { upd('sav_cuts')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' }))
    ),
    React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Dwell Time (s)', value: cutting.sav_dwell_time, onChange: function(v) { upd('sav_dwell_time')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Cutting Width (mm)', value: cutting.sav_cutting_width, onChange: function(v) { upd('sav_cutting_width')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    )
  );
};

var TurningCuttingParams = function(props) {
  var theme = props.theme; var cutting = props.cutting; var setCutting = props.setCutting;
  var upd = function(k) { return function(v) { setCutting(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var faceSelection = cutting.turn_face_selection || 'Front';
  var showFront = faceSelection === 'Front' || faceSelection === 'Both';
  var showBack = faceSelection === 'Back' || faceSelection === 'Both';
  var renderGroup = function(prefix, title) {
    return React.createElement(View, { key: prefix },
      React.createElement(Text, { style: { color: accentColor, fontSize: 12, fontWeight: '700', marginBottom: 6, marginTop: 4 } }, title),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Bore Feed', value: cutting[prefix + '_bore_feed'] || '', onChange: function(v) { upd(prefix + '_bore_feed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Chuck RPM', value: cutting[prefix + '_rpm'] || '', onChange: function(v) { upd(prefix + '_rpm')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      ),
      showFront ? React.createElement(FormField, { theme: theme, label: 'Front Face Feed', value: cutting[prefix + '_front_feed'] || '', onChange: function(v) { upd(prefix + '_front_feed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }) : null,
      showBack ? React.createElement(FormField, { theme: theme, label: 'Back Face Feed', value: cutting[prefix + '_back_feed'] || '', onChange: function(v) { upd(prefix + '_back_feed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }) : null,
      React.createElement(FormField, { theme: theme, label: 'Depth of Cut', value: cutting[prefix + '_doc'] || '', onChange: function(v) { upd(prefix + '_doc')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })
    );
  };
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'Hard Turning – Cutting Parameters', icon: 'tune', color: '#EA580C' }),
    renderGroup('turn_rough', 'ROUGH TURNING'),
    React.createElement(View, { style: { height: 1, backgroundColor: borderColor, marginVertical: 10 } }),
    renderGroup('turn_fin', 'FINISH TURNING')
  );
};

var IDGrindingCuttingParams = function(props) {
  var theme = props.theme; var cutting = props.cutting; var setCutting = props.setCutting;
  var upd = function(k) { return function(v) { setCutting(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var faceSelection = cutting.idg_face_selection || 'NA';
  var showFront = faceSelection === 'Front' || faceSelection === 'Front & Back';
  var showBack = faceSelection === 'Back' || faceSelection === 'Front & Back';
  var renderBoreGroup = function(prefix, title) {
    return React.createElement(View, null,
      React.createElement(Text, { style: { color: accentColor, fontSize: 12, fontWeight: '700', marginBottom: 6 } }, title),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Depth', value: cutting[prefix + '_depth'] || '', onChange: function(v) { upd(prefix + '_depth')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Feed', value: cutting[prefix + '_feed'] || '', onChange: function(v) { upd(prefix + '_feed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Spark Out', value: cutting[prefix + '_spark'] || '', onChange: function(v) { upd(prefix + '_spark')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Stroke', value: cutting[prefix + '_stroke'] || '', onChange: function(v) { upd(prefix + '_stroke')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      ),
      React.createElement(FormField, { theme: theme, label: 'RPM', value: cutting[prefix + '_rpm'] || '', onChange: function(v) { upd(prefix + '_rpm')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })
    );
  };
  var renderFaceGroup = function(prefix, title) {
    return React.createElement(View, null,
      React.createElement(Text, { style: { color: '#EC4899', fontSize: 12, fontWeight: '700', marginBottom: 6 } }, title),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Face Width (mm)', value: cutting[prefix + '_face_width'] || '', onChange: function(v) { upd(prefix + '_face_width')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Radial Feed', value: cutting[prefix + '_radial_feed'] || '', onChange: function(v) { upd(prefix + '_radial_feed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Osc Stroke (mm)', value: cutting[prefix + '_osc_stroke'] || '', onChange: function(v) { upd(prefix + '_osc_stroke')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Cut Pass/Osc', value: cutting[prefix + '_pass_per_osc'] || '', onChange: function(v) { upd(prefix + '_pass_per_osc')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Osc Feedrate', value: cutting[prefix + '_osc_feedrate'] || '', onChange: function(v) { upd(prefix + '_osc_feedrate')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Spark (mm/min)', value: cutting[prefix + '_spark'] || '', onChange: function(v) { upd(prefix + '_spark')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      ),
      React.createElement(FormField, { theme: theme, label: 'Sparkout Passes', value: cutting[prefix + '_sparkout_passes'] || '', onChange: function(v) { upd(prefix + '_sparkout_passes')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' })
    );
  };
  var renderDressingSection = function(prefix, title) {
    return React.createElement(View, { style: { marginTop: 8 } },
      React.createElement(Text, { style: { color: '#06B6D4', fontSize: 12, fontWeight: '700', marginBottom: 6 } }, title),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Dressing Amount', value: cutting[prefix + '_dress_amount'] || '', onChange: function(v) { upd(prefix + '_dress_amount')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Dressing Feed', value: cutting[prefix + '_dress_feed'] || '', onChange: function(v) { upd(prefix + '_dress_feed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Dressing Passes', value: cutting[prefix + '_dress_passes'] || '', onChange: function(v) { upd(prefix + '_dress_passes')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' })),
        React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Dress Frequency', value: cutting[prefix + '_dress_freq'] || '', onChange: function(v) { upd(prefix + '_dress_freq')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' }))
      ),
      React.createElement(FormField, { theme: theme, label: 'Dressing Time (s)', value: cutting[prefix + '_dress_time'] || '', onChange: function(v) { upd(prefix + '_dress_time')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })
    );
  };
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'ID Grinding – Cutting Parameters', icon: 'tune', color: '#06B6D4' }),
    React.createElement(Text, { style: { color: accentColor, fontSize: 12, fontWeight: '700', marginBottom: 6 } }, 'BORE – ROUGH'),
    renderBoreGroup('idg_bore_rough', 'BORE ROUGH'),
    React.createElement(View, { style: { height: 1, backgroundColor: borderColor, marginVertical: 8 } }),
    React.createElement(Text, { style: { color: accentColor, fontSize: 12, fontWeight: '700', marginBottom: 6 } }, 'BORE – FINISH'),
    renderBoreGroup('idg_bore_fin', 'BORE FINISH'),
    React.createElement(View, { style: { height: 1, backgroundColor: borderColor, marginVertical: 8 } }),
    React.createElement(DropdownField, { theme: theme, label: 'Face Selection', value: cutting.idg_face_selection, options: ['NA', 'Front', 'Back', 'Front & Back'], onChange: upd('idg_face_selection') }),
    showFront ? renderFaceGroup('idg_front', 'FRONT FACE PARAMETERS') : null,
    showBack ? renderFaceGroup('idg_back', 'BACK FACE PARAMETERS') : null,
    React.createElement(View, { style: { height: 1, backgroundColor: borderColor, marginVertical: 8 } }),
    renderDressingSection('idg_bore', 'BORE DRESSING'),
    faceSelection !== 'NA' ? renderDressingSection('idg_face', 'FACE DRESSING') : null
  );
};

var ODGrindingCuttingParams = function(props) {
  var theme = props.theme; var cutting = props.cutting; var setCutting = props.setCutting; var job = props.job;
  var upd = function(k) { return function(v) { setCutting(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var odCount = parseInt(job.no_of_od || '1', 10);
  var faceCountRaw = cutting.odg_face_count || '0';
  var faceCount = parseInt(faceCountRaw, 10);
  var faceCountOpts = ['0','1','2','3','4','5','6','7','8','9','10','11','12'];
  var renderODOrFaceGroup = function(index, type) {
    var prefix = 'odg_' + type + '_' + index;
    return React.createElement(View, { key: prefix, style: { backgroundColor: 'rgba(16,185,129,0.05)', borderRadius: 10, padding: 10, marginBottom: 8, borderWidth: 1, borderColor: 'rgba(16,185,129,0.2)' } },
      React.createElement(Text, { style: { color: type === 'od' ? '#10B981' : '#06B6D4', fontSize: 12, fontWeight: '700', marginBottom: 8 } }, (type === 'od' ? 'OD ' : 'Face ') + (index + 1)),
      ['Rough', 'Finish'].map(function(pass) {
        var pfx = prefix + '_' + pass.toLowerCase();
        return React.createElement(View, { key: pfx },
          React.createElement(Text, { style: { color: textSecondary, fontSize: 11, fontWeight: '600', marginBottom: 4 } }, pass.toUpperCase()),
          React.createElement(View, { style: { flexDirection: 'row', gap: 6 } },
            React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Grinding Stock', value: cutting[pfx + '_stock'] || '', onChange: function(v) { upd(pfx + '_stock')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
            React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Coarse Feed', value: cutting[pfx + '_coarse_feed'] || '', onChange: function(v) { upd(pfx + '_coarse_feed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
          ),
          React.createElement(View, { style: { flexDirection: 'row', gap: 6 } },
            React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Fine Feed', value: cutting[pfx + '_fine_feed'] || '', onChange: function(v) { upd(pfx + '_fine_feed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
            React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Super Finish Feed', value: cutting[pfx + '_sf_feed'] || '', onChange: function(v) { upd(pfx + '_sf_feed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
          ),
          React.createElement(View, { style: { flexDirection: 'row', gap: 6 } },
            React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Workhead RPM', value: cutting[pfx + '_wh_rpm'] || '', onChange: function(v) { upd(pfx + '_wh_rpm')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
            React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Wheel Spindle RPM', value: cutting[pfx + '_ws_rpm'] || '', onChange: function(v) { upd(pfx + '_ws_rpm')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
          ),
          React.createElement(FormField, { theme: theme, label: 'Cutting Speed', value: cutting[pfx + '_cutting_speed'] || '', onChange: function(v) { upd(pfx + '_cutting_speed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })
        );
      })
    );
  };
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'OD Grinding – Cutting Parameters', icon: 'tune', color: '#10B981' }),
    Array.from({ length: odCount }).map(function(_, i) { return renderODOrFaceGroup(i, 'od'); }),
    React.createElement(View, { style: { height: 1, backgroundColor: borderColor, marginVertical: 8 } }),
    React.createElement(DropdownField, { theme: theme, label: 'Face Count', value: faceCountRaw, options: faceCountOpts, onChange: upd('odg_face_count') }),
    faceCount > 0 ? Array.from({ length: faceCount }).map(function(_, i) { return renderODOrFaceGroup(i, 'face'); }) : null
  );
};

var GearGrindingCuttingParams = function(props) {
  var theme = props.theme; var cutting = props.cutting; var setCutting = props.setCutting;
  var upd = function(k) { return function(v) { setCutting(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var numCuts = parseInt(cutting.gg_num_cuts || '1', 10);
  var numCutsOpts = ['1','2','3','4','5','6','7','8','9','10'];
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'Gear Grinding – Cutting Parameters', icon: 'tune', color: '#D97706' }),
    React.createElement(DropdownField, { theme: theme, label: 'No of Cuts', value: cutting.gg_num_cuts, options: numCutsOpts, onChange: upd('gg_num_cuts') }),
    Array.from({ length: numCuts }).map(function(_, i) {
      var pfx = 'gg_cut_' + i;
      return React.createElement(View, { key: pfx, style: { backgroundColor: 'rgba(217,119,6,0.05)', borderRadius: 10, padding: 10, marginBottom: 8, borderWidth: 1, borderColor: 'rgba(217,119,6,0.25)' } },
        React.createElement(Text, { style: { color: '#D97706', fontSize: 12, fontWeight: '700', marginBottom: 8 } }, 'CUT ' + (i + 1)),
        React.createElement(DropdownField, { theme: theme, label: 'Cycle Type', value: cutting[pfx + '_cycle'] || 'Climb', options: ['Climb', 'Conventional'], onChange: upd(pfx + '_cycle') }),
        React.createElement(View, { style: { flexDirection: 'row', gap: 6 } },
          React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Wheel RPM', value: cutting[pfx + '_wheel_rpm'] || '', onChange: function(v) { upd(pfx + '_wheel_rpm')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
          React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Speed Infeed', value: cutting[pfx + '_speed_infeed'] || '', onChange: function(v) { upd(pfx + '_speed_infeed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
        ),
        React.createElement(View, { style: { flexDirection: 'row', gap: 6 } },
          React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Radial Feed', value: cutting[pfx + '_radial_feed'] || '', onChange: function(v) { upd(pfx + '_radial_feed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
          React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Axial Feed (mm/rev)', value: cutting[pfx + '_axial_feed'] || '', onChange: function(v) { upd(pfx + '_axial_feed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
        ),
        React.createElement(FormField, { theme: theme, label: 'Feed (mm/table rev)', value: cutting[pfx + '_feed'] || '', onChange: function(v) { upd(pfx + '_feed')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })
      );
    }),
    React.createElement(View, { style: { height: 1, backgroundColor: borderColor, marginVertical: 8 } }),
    React.createElement(SectionHeader, { theme: theme, title: 'Dressing Parameters', icon: 'settings', color: '#06B6D4' }),
    React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Rough Pass', value: cutting.gg_rough_pass, onChange: function(v) { upd('gg_rough_pass')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Rough Increment', value: cutting.gg_rough_increment, onChange: function(v) { upd('gg_rough_increment')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Finish Pass', value: cutting.gg_fin_pass, onChange: function(v) { upd('gg_fin_pass')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Finish Increment', value: cutting.gg_fin_increment, onChange: function(v) { upd('gg_fin_increment')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Wheel RPM (Rough)', value: cutting.gg_dress_wheel_rpm_rough, onChange: function(v) { upd('gg_dress_wheel_rpm_rough')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Wheel RPM (Finish)', value: cutting.gg_dress_wheel_rpm_fin, onChange: function(v) { upd('gg_dress_wheel_rpm_fin')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(FormField, { theme: theme, label: 'Dressing Time (s)', value: cutting.gg_dress_time, onChange: function(v) { upd('gg_dress_time')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })
  );
};

module.exports = {
  HobbingCuttingParams: HobbingCuttingParams,
  ShapingCuttingParams: ShapingCuttingParams,
  ShavingCuttingParams: ShavingCuttingParams,
  TurningCuttingParams: TurningCuttingParams,
  IDGrindingCuttingParams: IDGrindingCuttingParams,
  ODGrindingCuttingParams: ODGrindingCuttingParams,
  GearGrindingCuttingParams: GearGrindingCuttingParams
};
