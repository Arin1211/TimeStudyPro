// SMM calculations and result display
var React = require('react');
var View = require('react-native').View;
var Text = require('react-native').Text;
var Image = require('react-native').Image;
var TouchableOpacity = require('react-native').TouchableOpacity;
var TextInput = require('react-native').TextInput;
var useEffect = React.useEffect;

var formComponents = require('../../components/FormComponents');
var SectionHeader = formComponents.SectionHeader;
var constants = require('../../constants');
var primaryColor = constants.primaryColor;
var accentColor = constants.accentColor;
var cardColor = constants.cardColor;
var textSecondary = constants.textSecondary;
var errorColor = constants.errorColor;
var successColor = constants.successColor;
var borderColor = constants.borderColor;
var DRESSING_ELEMENTS = constants.DRESSING_ELEMENTS;
var MISC_ELEMENTS = constants.MISC_ELEMENTS;
var HANDLING_ELEMENTS = constants.HANDLING_ELEMENTS;
var APPROACH_ELEMENTS = constants.APPROACH_ELEMENTS;
var platformHooks = require('../../hooks/platformHooks');
var useCamera = platformHooks.useCamera;
var useState = React.useState;
var MaterialIcons = require('@expo/vector-icons').MaterialIcons;

function calculateSMM(laps, noOfJobLoad, tool, cutting, operation) {
  var jobLoad = parseFloat(noOfJobLoad) || 1;
  if (jobLoad <= 0) return null;
  var handlingTotal = 0; var machiningTotal = 0; var approachTotal = 0; var miscTotal = 0; var dressingTotalSec = 0;
  laps.forEach(function(lap) {
    var base = lap.baseElement; var sec = lap.seconds;
    if (DRESSING_ELEMENTS.includes(base)) { dressingTotalSec += sec; return; }
    if (MISC_ELEMENTS.includes(base)) { miscTotal += sec; return; }
    if (HANDLING_ELEMENTS.includes(base)) { handlingTotal += sec; return; }
    if (APPROACH_ELEMENTS.includes(base)) { approachTotal += sec; return; }
    machiningTotal += sec;
  });
  var dressingPerPieceSec = 0;
  if (dressingTotalSec > 0) {
    var dressingFreq = 1;
    var toolFreq = parseFloat(tool ? tool.grind_dress_freq : '') || 0;
    var idgBoreFreq = parseFloat(cutting ? cutting.idg_bore_dress_freq : '') || 0;
    if (toolFreq > 0) dressingFreq = toolFreq;
    else if (idgBoreFreq > 0) dressingFreq = idgBoreFreq;
    if (dressingFreq < 1) dressingFreq = 1;
    dressingPerPieceSec = dressingTotalSec / dressingFreq;
  }
  var totalSec = machiningTotal + handlingTotal + approachTotal + miscTotal + dressingPerPieceSec;
  var smmPerPiece = (totalSec / 60) / jobLoad;
  return {
    handling: (handlingTotal / 60).toFixed(2),
    machining: (machiningTotal / 60).toFixed(2),
    approach: (approachTotal / 60).toFixed(2),
    misc: (miscTotal / 60).toFixed(2),
    dressing: (dressingPerPieceSec / 60).toFixed(2),
    smm: smmPerPiece.toFixed(2)
  };
}

function filterOperationData(operation, job, cutting, tool) {
  var filtered = { job: {}, cutting: {}, tool: {} };
  var jobKeys = [], cuttingKeys = [], toolKeys = [];
  if (operation === 'Hobbing') {
    jobKeys = ['component_type', 'no_of_teeth', 'pcd', 'angle_type', 'direction', 'angle', 'face_width', 'whole_depth', 'no_of_job_load', 'outer_dia', 'root_dia', 'chamfering'];
    cuttingKeys = ['hob_2nd_cut', 'first_rpm', 'first_radial', 'first_axial', 'first_doc', 'first_cw', 'first_cycle', 'second_rpm', 'second_radial', 'second_axial', 'second_doc', 'second_cw', 'second_cycle'];
    toolKeys = ['hob_tool_no', 'hob_starts', 'hob_gashes', 'hob_coating', 'hob_make', 'hob_length', 'hob_angle', 'hob_direction'];
  } else if (operation === 'Shaping') {
    jobKeys = ['component_type', 'no_of_teeth', 'pcd', 'angle_type', 'direction', 'angle', 'face_width', 'whole_depth', 'no_of_job_load', 'outer_dia', 'root_dia'];
    cuttingKeys = ['shp_2nd', 'shp_3rd', 'shp_1_rpm', 'shp_1_radial', 'shp_1_rotary', 'shp_1_cw', 'shp_1_cycle', 'shp_2_rpm', 'shp_2_radial', 'shp_2_rotary', 'shp_2_cw', 'shp_2_cycle', 'shp_3_rpm', 'shp_3_radial', 'shp_3_rotary', 'shp_3_cw', 'shp_3_cycle', 'shp_ideal_rpm', 'shp_ideal_radial', 'shp_ideal_rotary', 'shp_ideal_cw', 'shp_ideal_cycle'];
    toolKeys = ['shp_tool_no', 'shp_material', 'shp_coating', 'shp_make', 'shp_teeth', 'shp_angle', 'shp_direction'];
  } else if (operation === 'Shaving') {
    jobKeys = ['component_type', 'no_of_teeth', 'pcd', 'angle_type', 'direction', 'angle', 'face_width', 'outer_dia', 'root_dia', 'no_of_job_load'];
    cuttingKeys = ['sav_cut_type', 'sav_rpm', 'sav_dwell_time', 'sav_cutting_width', 'sav_cuts'];
    toolKeys = ['sav_tool_no', 'sav_material', 'sav_make', 'sav_type', 'sav_condition', 'sav_pressure_angle'];
  } else if (operation === 'Turning') {
    jobKeys = ['component_type', 'bore_count', 'bores', 'face_count', 'faces', 'no_of_job_load'];
    cuttingKeys = ['turn_rough_bore_feed', 'turn_rough_front_feed', 'turn_rough_back_feed', 'turn_rough_rpm', 'turn_rough_doc', 'turn_fin_bore_feed', 'turn_fin_front_feed', 'turn_fin_back_feed', 'turn_fin_rpm', 'turn_fin_doc', 'turn_face_selection'];
    toolKeys = ['turn_rough_grade', 'turn_rough_spec', 'turn_rough_material', 'turn_rough_supplier', 'turn_fin_grade', 'turn_fin_spec', 'turn_fin_material', 'turn_fin_supplier'];
  } else if (operation === 'ID Grinding') {
    jobKeys = ['component_type', 'bore_dia', 'depth', 'no_of_job_load'];
    cuttingKeys = ['idg_bore_rough_depth', 'idg_bore_rough_feed', 'idg_bore_rough_spark', 'idg_bore_rough_stroke', 'idg_bore_rough_rpm', 'idg_bore_fin_depth', 'idg_bore_fin_feed', 'idg_bore_fin_spark', 'idg_bore_fin_stroke', 'idg_bore_fin_rpm', 'idg_face_selection', 'idg_front_face_width', 'idg_front_radial_feed', 'idg_front_osc_stroke', 'idg_front_pass_per_osc', 'idg_front_osc_feedrate', 'idg_front_spark', 'idg_front_sparkout_passes', 'idg_back_face_width', 'idg_back_radial_feed', 'idg_back_osc_stroke', 'idg_back_pass_per_osc', 'idg_back_osc_feedrate', 'idg_back_spark', 'idg_back_sparkout_passes', 'idg_bore_dress_amount', 'idg_bore_dress_feed', 'idg_bore_dress_passes', 'idg_bore_dress_freq', 'idg_bore_dress_time', 'idg_face_dress_amount', 'idg_face_dress_feed', 'idg_face_dress_passes', 'idg_face_dress_freq', 'idg_face_dress_time'];
    toolKeys = ['grind_wheel_spec', 'grind_wheel_make', 'grind_wheel_grade', 'grind_dress_tool', 'grind_dress_speed', 'grind_dress_freq'];
  } else if (operation === 'OD Grinding') {
    jobKeys = ['component_type', 'no_of_od', 'no_of_job_load'];
    cuttingKeys = ['odg_face_count', 'odg_ods', 'odg_faces'];
    toolKeys = ['grind_wheel_spec', 'grind_wheel_make', 'grind_wheel_grade', 'grind_dress_tool', 'grind_dress_speed', 'grind_dress_freq'];
  } else if (operation === 'Gear Grinding') {
    jobKeys = ['component_type', 'no_of_teeth', 'pcd', 'angle_type', 'direction', 'angle', 'face_width', 'stock_per_flank', 'module', 'no_of_job_load'];
    cuttingKeys = ['gg_num_cuts', 'gg_cuts_data', 'gg_wheel_rpm', 'gg_speed', 'gg_infeed', 'gg_rough_pass', 'gg_rough_increment', 'gg_fin_pass', 'gg_fin_increment', 'gg_dress_wheel_rpm_rough', 'gg_dress_wheel_rpm_fin', 'gg_dress_time'];
    toolKeys = ['grind_wheel_spec', 'grind_wheel_make', 'grind_wheel_grade', 'grind_dress_tool', 'grind_dress_speed', 'grind_dress_freq'];
  }
  jobKeys.forEach(function(k) { if (job && job[k] !== undefined && job[k] !== null && job[k] !== '') filtered.job[k] = job[k]; });
  cuttingKeys.forEach(function(k) { if (cutting && cutting[k] !== undefined && cutting[k] !== null && cutting[k] !== '') filtered.cutting[k] = cutting[k]; });
  toolKeys.forEach(function(k) { if (tool && tool[k] !== undefined && tool[k] !== null && tool[k] !== '') filtered.tool[k] = tool[k]; });
  return filtered;
}

var CalculationResults = function(props) {
  var theme = props.theme; var calc = props.calc;
  if (!calc) return null;
  var items = [
    { label: 'Handling Time', value: calc.handling + ' min', color: accentColor },
    { label: 'Machining Time', value: calc.machining + ' min', color: '#3B82F6' },
    { label: 'Approach & Retract', value: calc.approach + ' min', color: '#8B5CF6' },
    { label: 'Miscellaneous', value: calc.misc + ' min', color: textSecondary },
    { label: 'Dressing / Piece', value: calc.dressing + ' min', color: '#06B6D4' }
  ];
  return React.createElement(View, { style: { backgroundColor: cardColor, borderRadius: 18, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: 'rgba(30,64,175,0.3)' } },
    React.createElement(Text, { style: { fontSize: 15, fontWeight: '700', color: theme.colors.textPrimary, marginBottom: 16 } }, 'Time Calculation Results'),
    items.map(function(item, i) {
      return React.createElement(View, { key: String(i), style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: i < items.length - 1 ? 1 : 0, borderBottomColor: theme.colors.border } },
        React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 14 } }, item.label),
        React.createElement(Text, { style: { color: item.color, fontSize: 14, fontWeight: '700' } }, item.value)
      );
    }),
    React.createElement(View, { style: { marginTop: 16, paddingTop: 14, borderTopWidth: 2, borderTopColor: primaryColor, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' } },
      React.createElement(Text, { style: { fontSize: 16, fontWeight: '700', color: theme.colors.textPrimary } }, 'SMM / PIECE'),
      React.createElement(View, { style: { backgroundColor: primaryColor, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 8 } },
        React.createElement(Text, { style: { color: '#fff', fontSize: 22, fontWeight: '900' } }, calc.smm + ' min')
      )
    )
  );
};

var SignatureSection = function(props) {
  var theme = props.theme; var appCtx = props.appCtx;
  var remark = props.remark; var setRemark = props.setRemark;
  var verifiedByName = props.verifiedByName; var setVerifiedByName = props.setVerifiedByName;
  var verifiedByPhoto = props.verifiedByPhoto; var setVerifiedByPhoto = props.setVerifiedByPhoto;
  var cameraHook = useCamera(); var takePhoto = cameraHook.takePhoto; var photo = cameraHook.photo; var cameraError = cameraHook.error;
  var studyDoneBy = appCtx.currentUser ? (appCtx.currentUser.full_name || appCtx.currentUser.email || '') : '';
  useEffect(function() { if (photo && photo.uri) { setVerifiedByPhoto(photo.uri); } }, [photo]);
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'Remarks & Signature', icon: 'edit', color: accentColor }),
    React.createElement(View, { style: { marginBottom: 12 } },
      React.createElement(View, { style: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 } },
        React.createElement(Text, { style: { fontSize: 12, color: theme.colors.textSecondary, fontWeight: '500' } }, 'Remark (max 150)'),
        React.createElement(Text, { style: { fontSize: 12, color: remark.length > 150 ? errorColor : theme.colors.textSecondary } }, remark.length + '/150')
      ),
      React.createElement(TextInput, { value: remark, onChangeText: function(t) { if (t.length <= 150) setRemark(t); }, placeholder: 'Add any relevant remarks...', placeholderTextColor: theme.colors.textSecondary, multiline: true, numberOfLines: 3, textAlignVertical: 'top', style: { backgroundColor: theme.colors.background, borderRadius: 10, borderWidth: 1, borderColor: theme.colors.border, padding: 12, color: theme.colors.textPrimary, fontSize: 14, minHeight: 72 } })
    ),
    React.createElement(View, { style: { backgroundColor: 'rgba(30,64,175,0.1)', borderRadius: 12, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: 'rgba(30,64,175,0.3)', flexDirection: 'row', alignItems: 'center' } },
      React.createElement(MaterialIcons, { name: 'verified-user', size: 22, color: primaryColor }),
      React.createElement(View, { style: { marginLeft: 12 } },
        React.createElement(Text, { style: { fontSize: 12, color: theme.colors.textSecondary } }, 'Study Done By'),
        React.createElement(Text, { style: { fontSize: 15, fontWeight: '700', color: theme.colors.textPrimary } }, studyDoneBy || 'N/A')
      )
    ),
    React.createElement(View, { style: { marginBottom: 12 } },
      React.createElement(Text, { style: { fontSize: 12, color: theme.colors.textSecondary, marginBottom: 4, fontWeight: '500' } }, 'Verified By – Name'),
      React.createElement(TextInput, { value: verifiedByName, onChangeText: setVerifiedByName, placeholder: 'Verifier full name', placeholderTextColor: theme.colors.textSecondary, autoCapitalize: 'words', style: { backgroundColor: theme.colors.background, borderRadius: 10, borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: 12, paddingVertical: 11, color: theme.colors.textPrimary, fontSize: 14 } })
    ),
    React.createElement(View, null,
      React.createElement(Text, { style: { fontSize: 12, color: theme.colors.textSecondary, marginBottom: 6, fontWeight: '500' } }, 'Verified By – Photo Capture'),
      verifiedByPhoto ? React.createElement(View, { style: { marginBottom: 10 } },
        React.createElement(Image, { source: { uri: verifiedByPhoto }, style: { width: '100%', height: 180, borderRadius: 12, backgroundColor: theme.colors.background }, resizeMode: 'cover' }),
        React.createElement(TouchableOpacity, { onPress: function() { setVerifiedByPhoto(null); }, style: { position: 'absolute', top: 8, right: 8, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 16, padding: 5 } },
          React.createElement(MaterialIcons, { name: 'close', size: 18, color: '#fff' })
        )
      ) : null,
      React.createElement(TouchableOpacity, { onPress: function() { takePhoto(); }, style: { backgroundColor: theme.colors.background, borderRadius: 12, borderWidth: 2, borderColor: primaryColor, borderStyle: 'dashed', paddingVertical: 18, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 8 } },
        React.createElement(MaterialIcons, { name: 'camera-alt', size: 22, color: primaryColor }),
        React.createElement(Text, { style: { color: primaryColor, fontSize: 14, fontWeight: '600' } }, verifiedByPhoto ? 'Retake Photo' : 'Click Photo to Verify')
      ),
      cameraError ? React.createElement(Text, { style: { color: errorColor, fontSize: 12, marginTop: 6 } }, cameraError) : null
    )
  );
};

module.exports = { calculateSMM: calculateSMM, filterOperationData: filterOperationData, CalculationResults: CalculationResults, SignatureSection: SignatureSection };
