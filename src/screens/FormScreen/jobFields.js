// Operation-specific Job Detail field components
var React = require('react');
var View = require('react-native').View;

var formComponents = require('../../components/FormComponents');
var SectionHeader = formComponents.SectionHeader;
var FormField = formComponents.FormField;
var DropdownField = formComponents.DropdownField;

var ComponentTypeField = function(props) {
  var theme = props.theme; var job = props.job; var setJob = props.setJob;
  var upd = function(k) { return function(v) { setJob(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  return React.createElement(DropdownField, { theme: theme, label: 'Component Type *', value: job.component_type, options: ['Round Gear', 'Shaft'], onChange: upd('component_type') });
};

var HobbingJobFields = function(props) {
  var theme = props.theme; var job = props.job; var setJob = props.setJob;
  var upd = function(k) { return function(v) { setJob(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var mod = job.no_of_teeth && job.pcd ? (parseFloat(job.pcd) / parseFloat(job.no_of_teeth)).toFixed(3) : '';
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'Hobbing – Job Details', icon: 'settings', color: '#3B82F6' }),
    React.createElement(ComponentTypeField, { theme: theme, job: job, setJob: setJob }),
    React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'No of Teeth', value: job.no_of_teeth, onChange: function(v) { upd('no_of_teeth')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'PCD (mm)', value: job.pcd, onChange: function(v) { upd('pcd')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(FormField, { theme: theme, label: 'Module (PCD / Teeth)', value: mod, onChange: function() {}, editable: false }),
    React.createElement(DropdownField, { theme: theme, label: 'Angle Type', value: job.angle_type, options: ['Spur', 'Helical'], onChange: upd('angle_type') }),
    job.angle_type === 'Helical' ? React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(DropdownField, { theme: theme, label: 'Direction', value: job.direction, options: ['LH', 'RH'], onChange: upd('direction') })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Helix Angle (°)', value: job.angle, onChange: function(v) { upd('angle')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ) : null,
    React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Face Width (mm)', value: job.face_width, onChange: function(v) { upd('face_width')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Whole Depth (mm)', value: job.whole_depth, onChange: function(v) { upd('whole_depth')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Outer Dia (mm)', value: job.outer_dia, onChange: function(v) { upd('outer_dia')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Root Dia (mm)', value: job.root_dia, onChange: function(v) { upd('root_dia')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(DropdownField, { theme: theme, label: 'No of Job Load', value: job.no_of_job_load, options: ['1', '2'], onChange: upd('no_of_job_load') }),
    React.createElement(DropdownField, { theme: theme, label: 'Chamfering', value: job.chamfering, options: ['Yes', 'No'], onChange: upd('chamfering') })
  );
};

var ShapingJobFields = function(props) {
  var theme = props.theme; var job = props.job; var setJob = props.setJob;
  var upd = function(k) { return function(v) { setJob(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var mod = job.no_of_teeth && job.pcd ? (parseFloat(job.pcd) / parseFloat(job.no_of_teeth)).toFixed(3) : '';
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'Shaping – Job Details', icon: 'settings', color: '#8B5CF6' }),
    React.createElement(ComponentTypeField, { theme: theme, job: job, setJob: setJob }),
    React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'No of Teeth', value: job.no_of_teeth, onChange: function(v) { upd('no_of_teeth')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'PCD (mm)', value: job.pcd, onChange: function(v) { upd('pcd')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(FormField, { theme: theme, label: 'Module (PCD / Teeth)', value: mod, onChange: function() {}, editable: false }),
    React.createElement(DropdownField, { theme: theme, label: 'Angle Type', value: job.angle_type, options: ['Spur', 'Helical'], onChange: upd('angle_type') }),
    job.angle_type === 'Helical' ? React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(DropdownField, { theme: theme, label: 'Direction', value: job.direction, options: ['LH', 'RH'], onChange: upd('direction') })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Helix Angle (°)', value: job.angle, onChange: function(v) { upd('angle')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ) : null,
    React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Face Width (mm)', value: job.face_width, onChange: function(v) { upd('face_width')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Outer Dia (mm)', value: job.outer_dia, onChange: function(v) { upd('outer_dia')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(FormField, { theme: theme, label: 'Root Dia (mm)', value: job.root_dia, onChange: function(v) { upd('root_dia')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }),
    React.createElement(DropdownField, { theme: theme, label: 'No of Job Load', value: job.no_of_job_load, options: ['1', '2'], onChange: upd('no_of_job_load') })
  );
};

var ShavingJobFields = function(props) {
  var theme = props.theme; var job = props.job; var setJob = props.setJob;
  var upd = function(k) { return function(v) { setJob(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var mod = job.no_of_teeth && job.pcd ? (parseFloat(job.pcd) / parseFloat(job.no_of_teeth)).toFixed(3) : '';
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'Shaving – Job Details', icon: 'settings', color: '#EC4899' }),
    React.createElement(ComponentTypeField, { theme: theme, job: job, setJob: setJob }),
    React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'No of Teeth', value: job.no_of_teeth, onChange: function(v) { upd('no_of_teeth')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'PCD (mm)', value: job.pcd, onChange: function(v) { upd('pcd')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(FormField, { theme: theme, label: 'Module (PCD / Teeth)', value: mod, onChange: function() {}, editable: false }),
    React.createElement(DropdownField, { theme: theme, label: 'Angle Type', value: job.angle_type, options: ['Spur', 'Helical'], onChange: upd('angle_type') }),
    job.angle_type === 'Helical' ? React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(DropdownField, { theme: theme, label: 'Direction', value: job.direction, options: ['LH', 'RH'], onChange: upd('direction') })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Helix Angle (°)', value: job.angle, onChange: function(v) { upd('angle')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ) : null,
    React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Face Width (mm)', value: job.face_width, onChange: function(v) { upd('face_width')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Outer Dia (mm)', value: job.outer_dia, onChange: function(v) { upd('outer_dia')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(FormField, { theme: theme, label: 'Root Dia (mm)', value: job.root_dia, onChange: function(v) { upd('root_dia')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }),
    React.createElement(DropdownField, { theme: theme, label: 'No of Job Load', value: job.no_of_job_load, options: ['1', '2'], onChange: upd('no_of_job_load') })
  );
};

var TurningJobFields = function(props) {
  var theme = props.theme; var job = props.job; var setJob = props.setJob; var cutting = props.cutting; var setCutting = props.setCutting;
  var upd = function(k) { return function(v) { setJob(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var updC = function(k) { return function(v) { setCutting(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var boreCount = parseInt(job.bore_count || '0', 10);
  var faceCount = parseInt(job.face_count || '0', 10);
  var boreOpts = ['0','1','2','3','4','5','6','7','8','9','10'];
  var faceOpts = ['0','1','2','3','4','5'];
  var updBoreArr = function(index, field, value) {
    setJob(function(prev) {
      var newBores = prev.bores ? prev.bores.slice() : [];
      while (newBores.length < boreCount) { newBores.push({ dia: '', height: '' }); }
      if (!newBores[index]) newBores[index] = { dia: '', height: '' };
      newBores[index] = Object.assign({}, newBores[index]); newBores[index][field] = value;
      return Object.assign({}, prev, { bores: newBores });
    });
  };
  var updFaceArr = function(index, value) {
    setJob(function(prev) {
      var newFaces = prev.faces ? prev.faces.slice() : [];
      while (newFaces.length < faceCount) { newFaces.push(''); }
      newFaces[index] = value;
      return Object.assign({}, prev, { faces: newFaces });
    });
  };
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'Hard Turning – Job Details', icon: 'settings', color: '#EA580C' }),
    React.createElement(ComponentTypeField, { theme: theme, job: job, setJob: setJob }),
    React.createElement(DropdownField, { theme: theme, label: 'Bore Count', value: job.bore_count, options: boreOpts, onChange: function(v) { upd('bore_count')(v); } }),
    boreCount > 0 ? React.createElement(View, null,
      Array.from({ length: boreCount }).map(function(_, i) {
        var bores = job.bores || []; var b = bores[i] || { dia: '', height: '' };
        return React.createElement(View, { key: 'bore-' + i, style: { flexDirection: 'row', gap: 10 } },
          React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Bore ' + (i+1) + ' Dia (mm)', value: b.dia, onChange: function(v) { updBoreArr(i, 'dia', v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
          React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Bore ' + (i+1) + ' Height', value: b.height, onChange: function(v) { updBoreArr(i, 'height', v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
        );
      })
    ) : null,
    React.createElement(DropdownField, { theme: theme, label: 'Face Count', value: job.face_count, options: faceOpts, onChange: upd('face_count') }),
    faceCount > 0 ? React.createElement(View, null,
      React.createElement(DropdownField, { theme: theme, label: 'Face Selection', value: cutting.turn_face_selection, options: ['Front', 'Back', 'Both'], onChange: updC('turn_face_selection') }),
      Array.from({ length: faceCount }).map(function(_, i) {
        var faces = job.faces || [];
        return React.createElement(FormField, { key: 'face-' + i, theme: theme, label: 'Face ' + (i+1) + ' Width (mm)', value: faces[i] || '', onChange: function(v) { updFaceArr(i, v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' });
      })
    ) : null,
    React.createElement(DropdownField, { theme: theme, label: 'No of Job Load', value: job.no_of_job_load, options: ['1', '2'], onChange: upd('no_of_job_load') })
  );
};

var IDGrindingJobFields = function(props) {
  var theme = props.theme; var job = props.job; var setJob = props.setJob;
  var upd = function(k) { return function(v) { setJob(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'ID Grinding – Job Details', icon: 'settings', color: '#06B6D4' }),
    React.createElement(ComponentTypeField, { theme: theme, job: job, setJob: setJob }),
    React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Bore Diameter (mm)', value: job.bore_dia, onChange: function(v) { upd('bore_dia')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Depth (mm)', value: job.depth, onChange: function(v) { upd('depth')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(DropdownField, { theme: theme, label: 'No of Job Load', value: job.no_of_job_load, options: ['1', '2'], onChange: upd('no_of_job_load') })
  );
};

var ODGrindingJobFields = function(props) {
  var theme = props.theme; var job = props.job; var setJob = props.setJob;
  var upd = function(k) { return function(v) { setJob(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var odOpts = ['1','2','3','4','5','6','7','8','9','10','11','12'];
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'OD Grinding – Job Details', icon: 'settings', color: '#10B981' }),
    React.createElement(ComponentTypeField, { theme: theme, job: job, setJob: setJob }),
    React.createElement(DropdownField, { theme: theme, label: 'No of OD', value: job.no_of_od, options: odOpts, onChange: upd('no_of_od') }),
    React.createElement(DropdownField, { theme: theme, label: 'No of Job Load', value: job.no_of_job_load, options: ['1', '2'], onChange: upd('no_of_job_load') })
  );
};

var GearGrindingJobFields = function(props) {
  var theme = props.theme; var job = props.job; var setJob = props.setJob;
  var upd = function(k) { return function(v) { setJob(function(p) { var o = Object.assign({}, p); o[k] = v; return o; }); }; };
  var mod = job.no_of_teeth && job.pcd ? (parseFloat(job.pcd) / parseFloat(job.no_of_teeth)).toFixed(3) : '';
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'Gear Grinding – Job Details', icon: 'settings', color: '#D97706' }),
    React.createElement(ComponentTypeField, { theme: theme, job: job, setJob: setJob }),
    React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'No of Teeth', value: job.no_of_teeth, onChange: function(v) { upd('no_of_teeth')(v.replace(/[^0-9]/g, '')); }, keyboardType: 'numeric' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Module', value: job.module, onChange: function(v) { upd('module')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(DropdownField, { theme: theme, label: 'Angle Type', value: job.angle_type, options: ['Spur', 'Helical'], onChange: upd('angle_type') }),
    job.angle_type === 'Helical' ? React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(DropdownField, { theme: theme, label: 'Direction', value: job.direction, options: ['LH', 'RH'], onChange: upd('direction') })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Helix Angle (°)', value: job.angle, onChange: function(v) { upd('angle')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ) : null,
    React.createElement(View, { style: { flexDirection: 'row', gap: 10 } },
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Face Width (mm)', value: job.face_width, onChange: function(v) { upd('face_width')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' })),
      React.createElement(View, { style: { flex: 1 } }, React.createElement(FormField, { theme: theme, label: 'Stock per Flank (mm)', value: job.stock_per_flank, onChange: function(v) { upd('stock_per_flank')(v.replace(/[^0-9.]/g, '')); }, keyboardType: 'decimal-pad' }))
    ),
    React.createElement(DropdownField, { theme: theme, label: 'No of Job Load', value: job.no_of_job_load, options: ['1', '2'], onChange: upd('no_of_job_load') })
  );
};

module.exports = {
  HobbingJobFields: HobbingJobFields,
  ShapingJobFields: ShapingJobFields,
  ShavingJobFields: ShavingJobFields,
  TurningJobFields: TurningJobFields,
  IDGrindingJobFields: IDGrindingJobFields,
  ODGrindingJobFields: ODGrindingJobFields,
  GearGrindingJobFields: GearGrindingJobFields
};
