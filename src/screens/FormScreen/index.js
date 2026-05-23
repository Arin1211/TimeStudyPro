var React = require('react');
var useState = React.useState;
var useMemo = React.useMemo;
var View = require('react-native').View;
var Text = require('react-native').Text;
var TouchableOpacity = require('react-native').TouchableOpacity;
var ScrollView = require('react-native').ScrollView;
var ActivityIndicator = require('react-native').ActivityIndicator;
var Platform = require('react-native').Platform;
var Alert = require('react-native').Alert;
var MaterialIcons = require('@expo/vector-icons').MaterialIcons;
var MaterialCommunityIcons = require('@expo/vector-icons').MaterialCommunityIcons;
var useSafeAreaInsets = require('react-native-safe-area-context').useSafeAreaInsets;

var useTheme = require('../../contexts/ThemeContext').useTheme;
var useApp = require('../../contexts/AppContext').useApp;
var constants = require('../../constants');
var primaryColor = constants.primaryColor;
var accentColor = constants.accentColor;
var successColor = constants.successColor;
var OPERATIONS = constants.OPERATIONS;
var HEADER_HEIGHT = constants.HEADER_HEIGHT;
var WINDOW_HEIGHT = constants.WINDOW_HEIGHT;
var helpers = require('../../utils/helpers');
var getToday = helpers.getToday;
var makeId = helpers.makeId;
var platformHooks = require('../../hooks/platformHooks');
var useQuery = platformHooks.useQuery;
var useMutation = platformHooks.useMutation;

var formComponents = require('../../components/FormComponents');
var SectionHeader = formComponents.SectionHeader;
var FormField = formComponents.FormField;
var DropdownField = formComponents.DropdownField;

var jobFields = require('./jobFields');
var cuttingParamsComponents = require('./cuttingParams');
var toolDetailsModule = require('./toolDetails');
var stopwatchModule = require('./stopwatch');
var calcModule = require('./calculations');

var HobbingJobFields = jobFields.HobbingJobFields;
var ShapingJobFields = jobFields.ShapingJobFields;
var ShavingJobFields = jobFields.ShavingJobFields;
var TurningJobFields = jobFields.TurningJobFields;
var IDGrindingJobFields = jobFields.IDGrindingJobFields;
var ODGrindingJobFields = jobFields.ODGrindingJobFields;
var GearGrindingJobFields = jobFields.GearGrindingJobFields;

var HobbingCuttingParams = cuttingParamsComponents.HobbingCuttingParams;
var ShapingCuttingParams = cuttingParamsComponents.ShapingCuttingParams;
var ShavingCuttingParams = cuttingParamsComponents.ShavingCuttingParams;
var TurningCuttingParams = cuttingParamsComponents.TurningCuttingParams;
var IDGrindingCuttingParams = cuttingParamsComponents.IDGrindingCuttingParams;
var ODGrindingCuttingParams = cuttingParamsComponents.ODGrindingCuttingParams;
var GearGrindingCuttingParams = cuttingParamsComponents.GearGrindingCuttingParams;

var ToolDetailsSection = toolDetailsModule.ToolDetailsSection;
var StopwatchSection = stopwatchModule.StopwatchSection;
var calculateSMM = calcModule.calculateSMM;
var filterOperationData = calcModule.filterOperationData;
var CalculationResults = calcModule.CalculationResults;
var SignatureSection = calcModule.SignatureSection;

var useFormScreenState = function(operation) {
  var tc = useTheme(); var theme = tc.theme;
  var appCtx = useApp();
  var machineState = useState({ machine_name: '', machine_no: '', component_no: '', customer: '', operation_no: '', date: getToday(), loading_type: 'Manual' });
  var machine = machineState[0]; var setMachine = machineState[1];
  var jobState = useState({ component_type: 'Round Gear', no_of_teeth: '', pcd: '', angle_type: 'Spur', direction: '', angle: '', face_width: '', whole_depth: '', no_of_job_load: '1', outer_dia: '', root_dia: '', chamfering: '', bore_count: '0', bores: [], face_count: '0', faces: [], bore_dia: '', depth: '', no_of_od: '1', ods: [], module: '', stock_per_flank: '' });
  var job = jobState[0]; var setJob = jobState[1];
  var cuttingState = useState({
    hob_2nd_cut: 'NA', first_rpm: '', first_radial: '', first_axial: '', first_doc: '', first_cw: '', first_cycle: '', second_rpm: '', second_radial: '', second_axial: '', second_doc: '', second_cw: '', second_cycle: '',
    shp_2nd: 'NA', shp_3rd: 'NA', shp_1_rpm: '', shp_1_radial: '', shp_1_rotary: '', shp_1_cw: '', shp_1_cycle: 'Taper', shp_2_rpm: '', shp_2_radial: '', shp_2_rotary: '', shp_2_cw: '', shp_2_cycle: 'Taper', shp_3_rpm: '', shp_3_radial: '', shp_3_rotary: '', shp_3_cw: '', shp_3_cycle: 'Taper', shp_ideal_rpm: '', shp_ideal_radial: '', shp_ideal_rotary: '', shp_ideal_cw: '', shp_ideal_cycle: 'Taper',
    sav_cut_type: '', sav_rpm: '', sav_dwell_time: '', sav_cutting_width: '', sav_cuts: '',
    turn_rough_bore_feed: '', turn_rough_front_feed: '', turn_rough_back_feed: '', turn_rough_rpm: '', turn_rough_doc: '', turn_fin_bore_feed: '', turn_fin_front_feed: '', turn_fin_back_feed: '', turn_fin_rpm: '', turn_fin_doc: '', turn_face_selection: 'Front',
    idg_bore_rough_depth: '', idg_bore_rough_feed: '', idg_bore_rough_spark: '', idg_bore_rough_stroke: '', idg_bore_rough_rpm: '', idg_bore_fin_depth: '', idg_bore_fin_feed: '', idg_bore_fin_spark: '', idg_bore_fin_stroke: '', idg_bore_fin_rpm: '',
    idg_face_selection: 'NA', idg_front_face_width: '', idg_front_radial_feed: '', idg_front_osc_stroke: '', idg_front_pass_per_osc: '', idg_front_osc_feedrate: '', idg_front_spark: '', idg_front_sparkout_passes: '',
    idg_back_face_width: '', idg_back_radial_feed: '', idg_back_osc_stroke: '', idg_back_pass_per_osc: '', idg_back_osc_feedrate: '', idg_back_spark: '', idg_back_sparkout_passes: '',
    idg_bore_dress_amount: '', idg_bore_dress_feed: '', idg_bore_dress_passes: '', idg_bore_dress_freq: '', idg_bore_dress_time: '',
    idg_face_dress_amount: '', idg_face_dress_feed: '', idg_face_dress_passes: '', idg_face_dress_freq: '', idg_face_dress_time: '',
    odg_face_count: '0', odg_ods: [], odg_faces: [],
    gg_num_cuts: '1', gg_cuts_data: [], gg_wheel_rpm: '', gg_speed: '', gg_infeed: '',
    gg_rough_pass: '', gg_rough_increment: '', gg_fin_pass: '', gg_fin_increment: '', gg_dress_wheel_rpm_rough: '', gg_dress_wheel_rpm_fin: '', gg_dress_time: ''
  });
  var cutting = cuttingState[0]; var setCutting = cuttingState[1];
  var toolState = useState({ hob_tool_no: '', hob_starts: '', hob_gashes: '', hob_coating: '', hob_make: '', hob_length: '', hob_angle: '', hob_direction: '', shp_tool_no: '', shp_material: '', shp_coating: '', shp_make: '', shp_teeth: '', shp_angle: '', shp_direction: '', sav_tool_no: '', sav_material: '', sav_make: '', sav_type: '', sav_condition: '', sav_pressure_angle: '', turn_rough_grade: '', turn_rough_spec: '', turn_rough_material: '', turn_rough_supplier: '', turn_fin_grade: '', turn_fin_spec: '', turn_fin_material: '', turn_fin_supplier: '', grind_wheel_spec: '', grind_wheel_make: '', grind_wheel_grade: '', grind_dress_tool: '', grind_dress_speed: '', grind_dress_freq: '' });
  var tool = toolState[0]; var setTool = toolState[1];
  return { theme: theme, appCtx: appCtx, machine: machine, setMachine: setMachine, job: job, setJob: setJob, cutting: cutting, setCutting: setCutting, tool: tool, setTool: setTool };
};

var FormScreen = function(props) {
  var navigation = props.navigation; var route = props.route;
  var params = route && route.params ? route.params : {};
  var operation = params.operation || 'Hobbing';
  var opInfo = null;
  for (var oi = 0; oi < OPERATIONS.length; oi++) { if (OPERATIONS[oi].key === operation) { opInfo = OPERATIONS[oi]; break; } }
  if (!opInfo) opInfo = OPERATIONS[0];
  var state = useFormScreenState(operation);
  var theme = state.theme; var appCtx = state.appCtx;
  var insets = useSafeAreaInsets();
  var lapsState = useState([]); var laps = lapsState[0]; var setLaps = lapsState[1];
  var remarkState = useState(''); var remark = remarkState[0]; var setRemark = remarkState[1];
  var verifiedNameState = useState(''); var verifiedByName = verifiedNameState[0]; var setVerifiedByName = verifiedNameState[1];
  var verifiedPhotoState = useState(null); var verifiedByPhoto = verifiedPhotoState[0]; var setVerifiedByPhoto = verifiedPhotoState[1];
  var savingState = useState(false); var saving = savingState[0]; var setSaving = savingState[1];
  var savedState = useState(false); var saved = savedState[0]; var setSaved = savedState[1];
  var studiesQuery = useQuery('studies', {}, { column: 'created_at', ascending: false }); var studiesData = studiesQuery.data; var refetchStudies = studiesQuery.refetch;
  var insertStudyMut = useMutation('studies', 'insert'); var insertStudy = insertStudyMut.mutate;
  var deleteStudyMut = useMutation('studies', 'delete'); var deleteStudy = deleteStudyMut.mutate;
  var calc = useMemo(function() {
    if (laps.length === 0) return null;
    return calculateSMM(laps, state.job.no_of_job_load || '1', state.tool, state.cutting, operation);
  }, [laps, state.job.no_of_job_load, state.tool, state.cutting]);
  var updMachine = function(k) { return function(v) { state.setMachine(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var handleSave = function() {
    if (laps.length === 0) { if (Platform.OS === 'web') window.alert('No laps recorded.'); else Alert.alert('Missing Data', 'No laps recorded.'); return; }
    if (!state.machine.machine_name || !state.machine.component_no) { if (Platform.OS === 'web') window.alert('Please fill Machine Name and Component No.'); else Alert.alert('Missing Data', 'Fill Machine Name and Component No.'); return; }
    var noJobLoad = parseFloat(state.job.no_of_job_load) || 1;
    if (noJobLoad <= 0) { if (Platform.OS === 'web') window.alert('No of Job Load must be > 0.'); else Alert.alert('Validation Error', 'No of Job Load must be > 0.'); return; }
    var partName = state.machine.component_no || 'PART';
    var opPrefix = operation.substring(0, 4).toUpperCase();
    var opNo = state.machine.operation_no || '000';
    var machineName = (state.machine.machine_name || 'MACH').replace(/\s/g, '');
    var pdfName = partName + '_' + opPrefix + '_' + opNo + '_' + machineName + '.pdf';
    var studyDoneBy = appCtx.currentUser ? (appCtx.currentUser.full_name || appCtx.currentUser.email || '') : '';
    var filteredData = filterOperationData(operation, state.job, state.cutting, state.tool);
    setSaving(true);
    var existingStudies = studiesData || [];
    var deletePromise = Promise.resolve();
    if (existingStudies.length >= 50) { var oldest = existingStudies[existingStudies.length - 1]; if (oldest) { deletePromise = deleteStudy({ id: oldest.id }); } }
    deletePromise.then(function() {
      return insertStudy({ id: makeId(), user_id: appCtx.currentUser ? appCtx.currentUser.id : '', operation: operation, machine_name: state.machine.machine_name, machine_no: state.machine.machine_no, component_no: state.machine.component_no, customer: state.machine.customer, operation_no: state.machine.operation_no, date: state.machine.date, loading_type: state.machine.loading_type, job_details: JSON.stringify(filteredData.job), cutting_params: JSON.stringify(filteredData.cutting), tool_details: JSON.stringify(filteredData.tool), laps: JSON.stringify(laps), smm_per_piece: calc ? calc.smm : null, calc_breakdown: calc ? JSON.stringify(calc) : null, remark: remark, study_done_by: studyDoneBy, verified_by_name: verifiedByName, verified_by_photo: verifiedByPhoto, pdf_name: pdfName, created_at: Date.now() });
    }).then(function() {
      setSaving(false); setSaved(true); refetchStudies();
      if (Platform.OS === 'web') { window.alert('Study saved as: ' + pdfName); }
      else { Alert.alert('Study Saved', 'Saved as: ' + pdfName, [{ text: 'OK', onPress: function() { navigation.goBack(); } }]); }
    }).catch(function(e) {
      setSaving(false);
      if (Platform.OS === 'web') window.alert('Error: ' + (e.message || '')); else Alert.alert('Error', e.message || 'Could not save');
    });
  };
  var scrollH = Platform.OS === 'web' ? undefined : (WINDOW_HEIGHT - HEADER_HEIGHT - insets.top - insets.bottom);
  return React.createElement(View, { style: { flex: 1, backgroundColor: theme.colors.background } },
    React.createElement(View, { style: { height: HEADER_HEIGHT + insets.top, paddingTop: insets.top, backgroundColor: theme.colors.card, borderBottomWidth: 1, borderBottomColor: theme.colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 } },
      React.createElement(TouchableOpacity, { onPress: function() { navigation.goBack(); }, style: { marginRight: 10, padding: 4 } },
        React.createElement(MaterialIcons, { name: 'arrow-back', size: 26, color: theme.colors.textPrimary })
      ),
      React.createElement(View, { style: { width: 32, height: 32, borderRadius: 9, backgroundColor: opInfo.color, alignItems: 'center', justifyContent: 'center', marginRight: 10 } },
        React.createElement(MaterialCommunityIcons, { name: opInfo.icon, size: 18, color: '#fff' })
      ),
      React.createElement(View, { style: { flex: 1 } },
        React.createElement(Text, { style: { color: theme.colors.textPrimary, fontSize: 16, fontWeight: '700' } }, opInfo.label + ' Study'),
        React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 11 } }, 'VE Commercial Vehicle Limited')
      ),
      calc ? React.createElement(View, { style: { backgroundColor: primaryColor, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5 } },
        React.createElement(Text, { style: { color: '#fff', fontSize: 12, fontWeight: '800' } }, calc.smm),
        React.createElement(Text, { style: { color: 'rgba(255,255,255,0.7)', fontSize: 10 } }, 'SMM/PC')
      ) : null
    ),
    React.createElement(ScrollView, { style: Platform.OS === 'web' ? { flex: 1 } : { height: scrollH }, contentContainerStyle: { padding: 14, paddingBottom: insets.bottom + 24 }, keyboardShouldPersistTaps: 'handled', showsVerticalScrollIndicator: false, nestedScrollEnabled: true },
      React.createElement(View, { style: { backgroundColor: theme.colors.card, borderRadius: 16, padding: 14, marginBottom: 14, borderWidth: 1, borderColor: theme.colors.border } },
        React.createElement(SectionHeader, { theme: theme, title: 'Machine Details', icon: 'precision-manufacturing', color: primaryColor }),
        React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
          React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Machine Name', value: state.machine.machine_name, onChange: updMachine('machine_name') })),
          React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Machine No', value: state.machine.machine_no, onChange: updMachine('machine_no') }))
        ),
        React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
          React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Component No', value: state.machine.component_no, onChange: updMachine('component_no') })),
          React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Customer', value: state.machine.customer, onChange: updMachine('customer') }))
        ),
        React.createElement(FormField, { theme: theme, label: 'Operation', value: operation, onChange: function() {}, editable: false }),
        React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
          React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Operation No', value: state.machine.operation_no, onChange: updMachine('operation_no'), keyboardType: 'numeric' })),
          React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Date', value: state.machine.date, onChange: updMachine('date'), editable: false }))
        ),
        React.createElement(DropdownField, { theme: theme, label: 'Loading Type', value: state.machine.loading_type, options: ['Manual', 'Automatic'], onChange: updMachine('loading_type') })
      ),
      React.createElement(View, { style: { backgroundColor: theme.colors.card, borderRadius: 16, padding: 14, marginBottom: 14, borderWidth: 1, borderColor: theme.colors.border } },
        operation === 'Hobbing' ? React.createElement(HobbingJobFields, { theme: theme, job: state.job, setJob: state.setJob }) : null,
        operation === 'Shaping' ? React.createElement(ShapingJobFields, { theme: theme, job: state.job, setJob: state.setJob }) : null,
        operation === 'Shaving' ? React.createElement(ShavingJobFields, { theme: theme, job: state.job, setJob: state.setJob }) : null,
        operation === 'Turning' ? React.createElement(TurningJobFields, { theme: theme, job: state.job, setJob: state.setJob, cutting: state.cutting, setCutting: state.setCutting }) : null,
        operation === 'ID Grinding' ? React.createElement(IDGrindingJobFields, { theme: theme, job: state.job, setJob: state.setJob }) : null,
        operation === 'OD Grinding' ? React.createElement(ODGrindingJobFields, { theme: theme, job: state.job, setJob: state.setJob }) : null,
        operation === 'Gear Grinding' ? React.createElement(GearGrindingJobFields, { theme: theme, job: state.job, setJob: state.setJob }) : null
      ),
      React.createElement(View, { style: { backgroundColor: theme.colors.card, borderRadius: 16, padding: 14, marginBottom: 14, borderWidth: 1, borderColor: theme.colors.border } },
        operation === 'Hobbing' ? React.createElement(HobbingCuttingParams, { theme: theme, cutting: state.cutting, setCutting: state.setCutting }) : null,
        operation === 'Shaping' ? React.createElement(ShapingCuttingParams, { theme: theme, cutting: state.cutting, setCutting: state.setCutting }) : null,
        operation === 'Shaving' ? React.createElement(ShavingCuttingParams, { theme: theme, cutting: state.cutting, setCutting: state.setCutting }) : null,
        operation === 'Turning' ? React.createElement(TurningCuttingParams, { theme: theme, cutting: state.cutting, setCutting: state.setCutting }) : null,
        operation === 'ID Grinding' ? React.createElement(IDGrindingCuttingParams, { theme: theme, cutting: state.cutting, setCutting: state.setCutting }) : null,
        operation === 'OD Grinding' ? React.createElement(ODGrindingCuttingParams, { theme: theme, cutting: state.cutting, setCutting: state.setCutting, job: state.job }) : null,
        operation === 'Gear Grinding' ? React.createElement(GearGrindingCuttingParams, { theme: theme, cutting: state.cutting, setCutting: state.setCutting }) : null
      ),
      React.createElement(View, { style: { backgroundColor: theme.colors.card, borderRadius: 16, padding: 14, marginBottom: 14, borderWidth: 1, borderColor: theme.colors.border } },
        React.createElement(ToolDetailsSection, { theme: theme, tool: state.tool, setTool: state.setTool, operation: operation })
      ),
      React.createElement(View, { style: { backgroundColor: theme.colors.card, borderRadius: 16, padding: 14, marginBottom: 14, borderWidth: 1, borderColor: theme.colors.border } },
        React.createElement(StopwatchSection, { theme: theme, operation: operation, laps: laps, setLaps: setLaps })
      ),
      calc ? React.createElement(CalculationResults, { theme: theme, calc: calc }) : null,
      React.createElement(View, { style: { backgroundColor: theme.colors.card, borderRadius: 16, padding: 14, marginBottom: 14, borderWidth: 1, borderColor: theme.colors.border } },
        React.createElement(SignatureSection, { theme: theme, appCtx: appCtx, remark: remark, setRemark: setRemark, verifiedByName: verifiedByName, setVerifiedByName: setVerifiedByName, verifiedByPhoto: verifiedByPhoto, setVerifiedByPhoto: setVerifiedByPhoto })
      ),
      React.createElement(TouchableOpacity, { onPress: handleSave, disabled: saving || saved, style: { backgroundColor: saved ? successColor : accentColor, borderRadius: 16, paddingVertical: 18, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10, marginBottom: 8, opacity: saving ? 0.7 : 1, shadowColor: accentColor, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8 } },
        saving ? React.createElement(ActivityIndicator, { color: '#0F172A' }) :
        React.createElement(View, { style: { flexDirection: 'row', alignItems: 'center', gap: 10 } },
          React.createElement(MaterialIcons, { name: saved ? 'check-circle' : 'save', size: 24, color: '#0F172A' }),
          React.createElement(Text, { style: { color: '#0F172A', fontSize: 17, fontWeight: '800' } }, saved ? 'Study Saved!' : 'Save Study & Generate PDF')
        )
      )
    )
  );
};

module.exports = FormScreen;
