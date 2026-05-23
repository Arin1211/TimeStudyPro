var React = require('react');
var View = require('react-native').View;
var Text = require('react-native').Text;
var TouchableOpacity = require('react-native').TouchableOpacity;
var ScrollView = require('react-native').ScrollView;
var Modal = require('react-native').Modal;
var Image = require('react-native').Image;
var MaterialIcons = require('@expo/vector-icons').MaterialIcons;

var constants = require('../constants');
var primaryColor = constants.primaryColor;
var accentColor = constants.accentColor;
var textPrimary = constants.textPrimary;
var textSecondary = constants.textSecondary;
var warningColor = constants.warningColor;
var successColor = constants.successColor;
var platformHooks = require('../hooks/platformHooks');
var useShare = platformHooks.useShare;

var StudyPreviewModal = function(props) {
  var visible = props.visible; var onClose = props.onClose; var study = props.study;
  var theme = props.theme; var insetsTop = props.insetsTop; var insetsBottom = props.insetsBottom;
  var shareHook = useShare(); var shareText = shareHook.share;
  if (!study) return null;
  var jobDetails = null; var cuttingParams = null; var toolDetails = null; var laps = [];
  var calcBreakdown = null;
  try { jobDetails = study.job_details ? JSON.parse(study.job_details) : null; } catch(e) {}
  try { cuttingParams = study.cutting_params ? JSON.parse(study.cutting_params) : null; } catch(e) {}
  try { toolDetails = study.tool_details ? JSON.parse(study.tool_details) : null; } catch(e) {}
  try { laps = study.laps ? JSON.parse(study.laps) : []; } catch(e) {}
  try { calcBreakdown = study.calc_breakdown ? JSON.parse(study.calc_breakdown) : null; } catch(e) {}
  var renderKV = function(label, value, color) {
    if (!value && value !== 0) return null;
    if (value === '' || value === null || value === undefined) return null;
    return React.createElement(View, { style: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: theme.colors.border } },
      React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 13, flex: 1 } }, label),
      React.createElement(Text, { style: { color: color || theme.colors.textPrimary, fontSize: 13, fontWeight: '600', flex: 1, textAlign: 'right' } }, String(value))
    );
  };
  var renderSection = function(title, color, children) {
    var hasContent = false;
    React.Children.forEach(children, function(child) { if (child) hasContent = true; });
    if (!hasContent) return null;
    return React.createElement(View, { style: { backgroundColor: theme.colors.background, borderRadius: 14, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: theme.colors.border } },
      React.createElement(View, { style: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 } },
        React.createElement(View, { style: { width: 4, height: 18, backgroundColor: color || primaryColor, borderRadius: 2, marginRight: 8 } }),
        React.createElement(Text, { style: { fontSize: 14, fontWeight: '700', color: theme.colors.textPrimary } }, title)
      ),
      children
    );
  };
  var handleShare = function() {
    var text = 'TimeStudy Pro Report\n' + '====================\n' +
      'PDF Name: ' + (study.pdf_name || 'N/A') + '\n' +
      'Operation: ' + (study.operation || '') + '\n' +
      'Machine: ' + (study.machine_name || '') + '\n' +
      'Component: ' + (study.component_no || '') + '\n' +
      'Date: ' + (study.date || '') + '\n' +
      'SMM/PC: ' + (study.smm_per_piece || 'N/A') + ' min\n' +
      'Study By: ' + (study.study_done_by || '') + '\n' +
      'Verified By: ' + (study.verified_by_name || '') + '\n' +
      (study.remark ? 'Remark: ' + study.remark + '\n' : '') +
      (calcBreakdown ? '---\nHandling: ' + calcBreakdown.handling + ' min\nMachining: ' + calcBreakdown.machining + ' min\nApproach: ' + calcBreakdown.approach + ' min\n' : '');
    onClose();
    setTimeout(function() { shareText({ message: text }); }, 300);
  };
  return React.createElement(Modal, { visible: visible, transparent: true, animationType: 'slide', onRequestClose: onClose },
    React.createElement(View, { style: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', marginTop: insetsTop } },
      React.createElement(View, { style: { flex: 1, maxHeight: '92%', marginTop: 'auto', backgroundColor: theme.colors.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingBottom: insetsBottom + 16 } },
        React.createElement(View, { style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: theme.colors.border } },
          React.createElement(View, { style: { flex: 1, marginRight: 12 } },
            React.createElement(Text, { style: { fontSize: 16, fontWeight: '800', color: theme.colors.textPrimary }, numberOfLines: 2 }, study.pdf_name || 'Study Preview'),
            React.createElement(Text, { style: { fontSize: 12, color: theme.colors.textSecondary, marginTop: 2 } }, study.operation + ' • ' + (study.date || ''))
          ),
          React.createElement(View, { style: { flexDirection: 'row', gap: 8 } },
            React.createElement(TouchableOpacity, { onPress: handleShare, style: { backgroundColor: 'rgba(52,211,153,0.15)', borderRadius: 10, padding: 10 } },
              React.createElement(MaterialIcons, { name: 'share', size: 20, color: successColor })
            ),
            React.createElement(TouchableOpacity, { onPress: onClose },
              React.createElement(MaterialIcons, { name: 'close', size: 26, color: theme.colors.textSecondary })
            )
          )
        ),
        React.createElement(ScrollView, { style: { flex: 1 }, contentContainerStyle: { padding: 16, paddingBottom: 24 }, showsVerticalScrollIndicator: false },
          calcBreakdown ? React.createElement(View, { style: { backgroundColor: 'rgba(30,64,175,0.2)', borderRadius: 16, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: 'rgba(30,64,175,0.4)' } },
            React.createElement(Text, { style: { color: textPrimary, fontSize: 14, fontWeight: '700', marginBottom: 12 } }, 'SMM Calculation Summary'),
            React.createElement(View, { style: { flexDirection: 'row', justifyContent: 'space-around' } },
              React.createElement(View, { style: { alignItems: 'center' } }, React.createElement(Text, { style: { color: accentColor, fontSize: 24, fontWeight: '900' } }, study.smm_per_piece || '—'), React.createElement(Text, { style: { color: textSecondary, fontSize: 11 } }, 'SMM/PC (min)')),
              React.createElement(View, { style: { alignItems: 'center' } }, React.createElement(Text, { style: { color: primaryColor, fontSize: 18, fontWeight: '700' } }, calcBreakdown.machining), React.createElement(Text, { style: { color: textSecondary, fontSize: 11 } }, 'Machining (min)')),
              React.createElement(View, { style: { alignItems: 'center' } }, React.createElement(Text, { style: { color: warningColor, fontSize: 18, fontWeight: '700' } }, calcBreakdown.handling), React.createElement(Text, { style: { color: textSecondary, fontSize: 11 } }, 'Handling (min)'))
            )
          ) : null,
          renderSection('Machine Details', primaryColor,
            React.createElement(View, null,
              renderKV('Machine Name', study.machine_name),
              renderKV('Machine No', study.machine_no),
              renderKV('Component No', study.component_no),
              renderKV('Customer', study.customer),
              renderKV('Operation No', study.operation_no),
              renderKV('Date', study.date),
              renderKV('Loading Type', study.loading_type)
            )
          ),
          jobDetails ? renderSection('Job Details', '#3B82F6',
            React.createElement(View, null,
              renderKV('Component Type', jobDetails.component_type),
              renderKV('No of Teeth', jobDetails.no_of_teeth),
              renderKV('PCD (mm)', jobDetails.pcd),
              renderKV('Module', jobDetails.module),
              renderKV('Angle Type', jobDetails.angle_type),
              renderKV('Direction', jobDetails.direction),
              renderKV('Helix Angle', jobDetails.angle ? jobDetails.angle + '°' : null),
              renderKV('Face Width', jobDetails.face_width ? jobDetails.face_width + ' mm' : null),
              renderKV('Whole Depth', jobDetails.whole_depth ? jobDetails.whole_depth + ' mm' : null),
              renderKV('Outer Dia', jobDetails.outer_dia ? jobDetails.outer_dia + ' mm' : null),
              renderKV('Root Dia', jobDetails.root_dia ? jobDetails.root_dia + ' mm' : null),
              renderKV('Bore Dia', jobDetails.bore_dia ? jobDetails.bore_dia + ' mm' : null),
              renderKV('Depth', jobDetails.depth ? jobDetails.depth + ' mm' : null),
              renderKV('Stock/Flank', jobDetails.stock_per_flank ? jobDetails.stock_per_flank + ' mm' : null),
              renderKV('No of OD', jobDetails.no_of_od),
              renderKV('Face Count', jobDetails.face_count),
              renderKV('Bore Count', jobDetails.bore_count),
              renderKV('No of Job Load', jobDetails.no_of_job_load),
              renderKV('Chamfering', jobDetails.chamfering)
            )
          ) : null,
          laps && laps.length > 0 ? renderSection('Recorded Laps (' + laps.length + ')', accentColor,
            React.createElement(View, null,
              laps.map(function(lap, i) {
                if (!lap.element) return null;
                return React.createElement(View, { key: String(i), style: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5, borderBottomWidth: 1, borderBottomColor: theme.colors.border } },
                  React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 12, flex: 2 } }, (i + 1) + '. ' + (lap.element || '—')),
                  React.createElement(Text, { style: { color: theme.colors.textPrimary, fontSize: 12, fontWeight: '600', flex: 1, textAlign: 'right' } }, lap.seconds ? lap.seconds.toFixed(2) + 's' : '')
                );
              })
            )
          ) : null,
          calcBreakdown ? renderSection('Time Breakdown', successColor,
            React.createElement(View, null,
              renderKV('Handling Time', calcBreakdown.handling + ' min', accentColor),
              renderKV('Machining Time', calcBreakdown.machining + ' min', '#3B82F6'),
              renderKV('Approach & Retract', calcBreakdown.approach + ' min', '#8B5CF6'),
              renderKV('Miscellaneous', calcBreakdown.misc + ' min'),
              renderKV('Dressing/Piece', calcBreakdown.dressing + ' min', '#06B6D4'),
              renderKV('SMM per Piece', calcBreakdown.smm + ' min', accentColor)
            )
          ) : null,
          study.study_done_by || study.verified_by_name || study.remark ? renderSection('Remarks & Verification', warningColor,
            React.createElement(View, null,
              renderKV('Study Done By', study.study_done_by),
              renderKV('Verified By', study.verified_by_name),
              study.remark ? React.createElement(View, { style: { paddingTop: 8 } },
                React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 12 } }, 'Remark'),
                React.createElement(Text, { style: { color: theme.colors.textPrimary, fontSize: 13, marginTop: 4 } }, study.remark)
              ) : null
            )
          ) : null,
          study.verified_by_photo ? React.createElement(View, { style: { marginBottom: 12 } },
            React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 12, marginBottom: 8 } }, 'Verification Photo'),
            React.createElement(Image, { source: { uri: study.verified_by_photo }, style: { width: '100%', height: 180, borderRadius: 12, backgroundColor: theme.colors.background }, resizeMode: 'cover' })
          ) : null
        )
      )
    )
  );
};

module.exports = StudyPreviewModal;
