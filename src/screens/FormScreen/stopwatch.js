// Stopwatch and LapItem components
var React = require('react');
var useState = React.useState;
var useEffect = React.useEffect;
var useMemo = React.useMemo;
var View = require('react-native').View;
var Text = require('react-native').Text;
var TouchableOpacity = require('react-native').TouchableOpacity;
var Platform = require('react-native').Platform;
var Alert = require('react-native').Alert;
var MaterialIcons = require('@expo/vector-icons').MaterialIcons;

var formComponents = require('../../components/FormComponents');
var SectionHeader = formComponents.SectionHeader;
var FormField = formComponents.FormField;
var DropdownField = formComponents.DropdownField;
var constants = require('../../constants');
var primaryColor = constants.primaryColor;
var accentColor = constants.accentColor;
var errorColor = constants.errorColor;
var successColor = constants.successColor;
var HANDLING_ELEMENTS = constants.HANDLING_ELEMENTS;
var APPROACH_ELEMENTS = constants.APPROACH_ELEMENTS;
var MISC_ELEMENTS = constants.MISC_ELEMENTS;
var DRESSING_ELEMENTS = constants.DRESSING_ELEMENTS;
var NO_COUNT_ELEMENTS = constants.NO_COUNT_ELEMENTS;
var helpers = require('../../utils/helpers');
var formatTime = helpers.formatTime;
var secToMin = helpers.secToMin;
var makeId = helpers.makeId;
var getElementsForOp = helpers.getElementsForOp;

var LapItem = function(props) {
  var lap = props.lap; var i = props.index; var theme = props.theme;
  var running = props.running; var elements = props.elements;
  var elemCounts = props.elemCounts; var setElemCounts = props.setElemCounts;
  var setLaps = props.setLaps; var laps = props.laps;
  var elemShowState = useState(false); var elemShow = elemShowState[0]; var setElemShow = elemShowState[1];
  var miscTextState = useState(lap.remark || ''); var miscText = miscTextState[0]; var setMiscText = miscTextState[1];
  var selectedElemState = useState(lap.baseElement || ''); var selectedElem = selectedElemState[0]; var setSelectedElem = selectedElemState[1];
  var showMergeState = useState(false); var showMerge = showMergeState[0]; var setShowMerge = showMergeState[1];
  useEffect(function() { setElemShow(selectedElem === 'Miscellaneous' || selectedElem === 'OD Grinding'); }, [selectedElem]);
  var handleElemSelect = function(elem) {
    setSelectedElem(elem);
    var elemLabel = elem;
    if (!NO_COUNT_ELEMENTS.includes(elem)) {
      var newCounts = Object.assign({}, elemCounts);
      newCounts[elem] = (newCounts[elem] || 0) + 1;
      setElemCounts(newCounts);
      var count = newCounts[elem];
      if (count === 2) elemLabel = elem + ' 2ND';
      else if (count === 3) elemLabel = elem + ' 3RD';
      else if (count > 3) elemLabel = elem + ' ' + count + 'TH';
    }
    var remark = (elem === 'Miscellaneous' || elem === 'OD Grinding') ? miscText : '';
    setLaps(function(prev) { var updated = prev.slice(); updated[i] = Object.assign({}, updated[i], { element: elemLabel, baseElement: elem, remark: remark }); return updated; });
  };
  var handleMiscChange = function(text) {
    setMiscText(text);
    setLaps(function(prev) { var updated = prev.slice(); updated[i] = Object.assign({}, updated[i], { remark: text }); return updated; });
  };
  var handleDeleteLap = function() { setLaps(function(prev) { return prev.filter(function(_, idx) { return idx !== i; }); }); };
  var handleMergeLap = function(nextIndex) {
    setLaps(function(prev) {
      var updated = prev.slice(); var currentLap = updated[i]; var nextLap = updated[nextIndex];
      updated[i] = Object.assign({}, currentLap, { seconds: currentLap.seconds + nextLap.seconds });
      updated.splice(nextIndex, 1); return updated;
    });
    setShowMerge(false);
  };
  return React.createElement(View, { style: { backgroundColor: theme.colors.card, borderRadius: 10, padding: 12, marginBottom: 6, borderWidth: 1, borderColor: theme.colors.border } },
    React.createElement(View, { style: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 } },
      React.createElement(View, { style: { width: 26, height: 26, borderRadius: 13, backgroundColor: primaryColor, alignItems: 'center', justifyContent: 'center', marginRight: 8 } },
        React.createElement(Text, { style: { color: '#fff', fontSize: 11, fontWeight: '700' } }, String(i + 1))
      ),
      React.createElement(View, { style: { flex: 1 } },
        React.createElement(Text, { style: { color: theme.colors.textPrimary, fontSize: 13, fontWeight: '600' } }, lap.element || 'Tap to select element'),
        React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 11, marginTop: 1 } }, lap.seconds.toFixed(2) + 's (' + secToMin(lap.seconds) + ' min)')
      )
    ),
    !running ? React.createElement(View, null,
      DRESSING_ELEMENTS.includes(lap.baseElement) ? React.createElement(View, { style: { backgroundColor: 'rgba(6,182,212,0.1)', borderRadius: 8, padding: 8, marginBottom: 6 } },
        React.createElement(Text, { style: { color: '#06B6D4', fontSize: 12, fontWeight: '600' } }, '✓ Dressing time auto-captured: ' + lap.seconds.toFixed(2) + 's')
      ) : null,
      !DRESSING_ELEMENTS.includes(lap.baseElement) ? React.createElement(DropdownField, { theme: theme, label: 'Select Element', value: selectedElem, options: elements, onChange: handleElemSelect }) : null,
      elemShow ? React.createElement(FormField, { theme: theme, label: selectedElem === 'OD Grinding' ? 'OD Diameter (mm)' : 'Miscellaneous Remark', value: miscText, onChange: handleMiscChange, placeholder: selectedElem === 'OD Grinding' ? 'Enter diameter' : 'Describe activity' }) : null,
      React.createElement(View, { style: { flexDirection: 'row', gap: 6, marginTop: 6 } },
        React.createElement(TouchableOpacity, { onPress: handleDeleteLap, style: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(239,68,68,0.15)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 7, justifyContent: 'center', gap: 4 } },
          React.createElement(MaterialIcons, { name: 'delete-outline', size: 14, color: errorColor }),
          React.createElement(Text, { style: { color: errorColor, fontSize: 11, fontWeight: '600' } }, 'Delete')
        ),
        i < laps.length - 1 ? React.createElement(TouchableOpacity, { onPress: function() { setShowMerge(true); }, style: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(139,92,246,0.15)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 7, justifyContent: 'center', gap: 4 } },
          React.createElement(MaterialIcons, { name: 'merge', size: 14, color: '#8B5CF6' }),
          React.createElement(Text, { style: { color: '#8B5CF6', fontSize: 11, fontWeight: '600' } }, 'Merge')
        ) : null
      ),
      showMerge && i < laps.length - 1 ? React.createElement(View, { style: { backgroundColor: 'rgba(139,92,246,0.1)', borderRadius: 8, padding: 10, marginTop: 6, borderWidth: 1, borderColor: 'rgba(139,92,246,0.3)' } },
        React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 12, marginBottom: 6, fontWeight: '600' } }, 'Merge with Lap ' + (i + 2) + '?'),
        React.createElement(View, { style: { flexDirection: 'row', gap: 6 } },
          React.createElement(TouchableOpacity, { onPress: function() { setShowMerge(false); }, style: { flex: 1, backgroundColor: theme.colors.background, borderRadius: 6, paddingVertical: 7, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border } },
            React.createElement(Text, { style: { color: theme.colors.textPrimary, fontSize: 12 } }, 'Cancel')
          ),
          React.createElement(TouchableOpacity, { onPress: function() { handleMergeLap(i + 1); }, style: { flex: 1, backgroundColor: '#8B5CF6', borderRadius: 6, paddingVertical: 7, alignItems: 'center' } },
            React.createElement(Text, { style: { color: '#fff', fontSize: 12, fontWeight: '600' } }, 'Merge')
          )
        )
      ) : null
    ) : null
  );
};

var StopwatchSection = function(props) {
  var theme = props.theme; var operation = props.operation;
  var laps = props.laps; var setLaps = props.setLaps;
  var runningState = useState(false); var running = runningState[0]; var setRunning = runningState[1];
  var elapsedState = useState(0); var elapsed = elapsedState[0]; var setElapsed = elapsedState[1];
  var startTimeState = useState(0); var startTime = startTimeState[0]; var setStartTime = startTimeState[1];
  var lapStartState = useState(0); var lapStart = lapStartState[0]; var setLapStart = lapStartState[1];
  var currentLapElapsedState = useState(0); var currentLapElapsed = currentLapElapsedState[0]; var setCurrentLapElapsed = currentLapElapsedState[1];
  var elemCountsState = useState({}); var elemCounts = elemCountsState[0]; var setElemCounts = elemCountsState[1];
  var elements = useMemo(function() { return getElementsForOp(operation); }, [operation]);
  useEffect(function() {
    if (!running) return;
    var interval = setInterval(function() { var now = Date.now(); setElapsed(now - startTime); setCurrentLapElapsed(now - lapStart); }, 50);
    return function() { clearInterval(interval); };
  }, [running, startTime, lapStart]);
  var handleStart = function() {
    if (running) return;
    var now = Date.now(); setStartTime(now); setLapStart(now); setRunning(true);
  };
  var handleStop = function() { if (!running) return; setRunning(false); };
  var doReset = function() { setRunning(false); setElapsed(0); setCurrentLapElapsed(0); setStartTime(0); setLapStart(0); setLaps([]); setElemCounts({}); };
  var handleReset = function() {
    if (Platform.OS === 'web') { if (!window.confirm('Reset stopwatch? This will clear all laps.')) return; doReset(); }
    else { Alert.alert('Reset Stopwatch', 'Clear all laps and reset timer?', [{ text: 'Cancel', style: 'cancel' }, { text: 'Reset', style: 'destructive', onPress: doReset }]); }
  };
  var handleLap = function() {
    if (!running) return;
    var now = Date.now(); var lapMs = now - lapStart; var lapSec = lapMs / 1000;
    var newLap = { id: makeId(), element: '', baseElement: '', seconds: lapSec, remark: '' };
    setLaps(function(prev) { return prev.concat([newLap]); });
    setLapStart(now); setCurrentLapElapsed(0);
  };
  var handleUndo = function() {
    if (laps.length === 0) return;
    var last = laps[laps.length - 1];
    setLaps(function(prev) { return prev.slice(0, -1); });
    if (!NO_COUNT_ELEMENTS.includes(last.baseElement)) {
      setElemCounts(function(prev) { var copy = Object.assign({}, prev); if (copy[last.baseElement] && copy[last.baseElement] > 0) copy[last.baseElement]--; return copy; });
    }
  };
  var handlingTime = useMemo(function() { return laps.filter(function(l) { return HANDLING_ELEMENTS.includes(l.baseElement); }).reduce(function(a, l) { return a + l.seconds; }, 0); }, [laps]);
  var machiningTime = useMemo(function() { return laps.filter(function(l) { return !HANDLING_ELEMENTS.includes(l.baseElement) && !APPROACH_ELEMENTS.includes(l.baseElement) && !MISC_ELEMENTS.includes(l.baseElement) && !DRESSING_ELEMENTS.includes(l.baseElement); }).reduce(function(a, l) { return a + l.seconds; }, 0); }, [laps]);
  var approachTime = useMemo(function() { return laps.filter(function(l) { return APPROACH_ELEMENTS.includes(l.baseElement); }).reduce(function(a, l) { return a + l.seconds; }, 0); }, [laps]);
  return React.createElement(View, null,
    React.createElement(SectionHeader, { theme: theme, title: 'Stopwatch & Element Recording', icon: 'timer', color: '#F59E0B' }),
    React.createElement(View, { style: { backgroundColor: theme.colors.background, borderRadius: 18, padding: 20, marginBottom: 12, borderWidth: 1, borderColor: theme.colors.border, alignItems: 'center' } },
      React.createElement(Text, { style: { fontSize: 52, fontWeight: '800', color: running ? accentColor : theme.colors.textPrimary, letterSpacing: 2, marginBottom: 6 } }, formatTime(elapsed)),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8, marginBottom: 10 } },
        React.createElement(View, { style: { backgroundColor: 'rgba(245,158,11,0.1)', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 } },
          React.createElement(Text, { style: { color: accentColor, fontSize: 12 } }, 'Lap: ' + formatTime(currentLapElapsed))
        ),
        running ? React.createElement(View, { style: { backgroundColor: 'rgba(52,211,153,0.1)', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 } },
          React.createElement(Text, { style: { color: successColor, fontSize: 12 } }, '● RUNNING')
        ) : null
      ),
      React.createElement(View, { style: { flexDirection: 'row', gap: 8, marginBottom: 10, width: '100%' } },
        !running ? React.createElement(TouchableOpacity, { onPress: handleStart, style: { flex: 1, backgroundColor: successColor, borderRadius: 12, paddingVertical: 14, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 6 } },
          React.createElement(MaterialIcons, { name: 'play-arrow', size: 20, color: '#fff' }),
          React.createElement(Text, { style: { color: '#fff', fontWeight: '700', fontSize: 14 } }, 'START')
        ) : React.createElement(TouchableOpacity, { onPress: handleStop, style: { flex: 1, backgroundColor: errorColor, borderRadius: 12, paddingVertical: 14, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 6 } },
          React.createElement(MaterialIcons, { name: 'stop', size: 20, color: '#fff' }),
          React.createElement(Text, { style: { color: '#fff', fontWeight: '700', fontSize: 14 } }, 'STOP')
        ),
        React.createElement(TouchableOpacity, { onPress: handleUndo, style: { backgroundColor: 'rgba(148,163,184,0.2)', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 14, alignItems: 'center' } },
          React.createElement(MaterialIcons, { name: 'undo', size: 20, color: theme.colors.textSecondary })
        ),
        React.createElement(TouchableOpacity, { onPress: handleReset, style: { backgroundColor: 'rgba(239,68,68,0.15)', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 14, alignItems: 'center' } },
          React.createElement(MaterialIcons, { name: 'refresh', size: 20, color: errorColor })
        )
      ),
      React.createElement(TouchableOpacity, { onPress: handleLap, disabled: !running, style: { width: '100%', backgroundColor: running ? primaryColor : 'rgba(30,64,175,0.25)', borderRadius: 12, paddingVertical: 16, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 8 } },
        React.createElement(MaterialIcons, { name: 'flag', size: 20, color: '#fff' }),
        React.createElement(Text, { style: { color: '#fff', fontWeight: '800', fontSize: 15 } }, 'LAP')
      )
    ),
    laps.length > 0 ? React.createElement(View, { style: { backgroundColor: 'rgba(30,64,175,0.08)', borderRadius: 12, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: 'rgba(30,64,175,0.25)' } },
      React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 12, fontWeight: '700', marginBottom: 8 } }, 'LIVE BREAKDOWN'),
      React.createElement(View, { style: { flexDirection: 'row', justifyContent: 'space-around' } },
        React.createElement(View, { style: { alignItems: 'center' } }, React.createElement(Text, { style: { color: primaryColor, fontSize: 16, fontWeight: '800' } }, secToMin(machiningTime)), React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 10 } }, 'Machining (min)')),
        React.createElement(View, { style: { alignItems: 'center' } }, React.createElement(Text, { style: { color: accentColor, fontSize: 16, fontWeight: '800' } }, secToMin(handlingTime)), React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 10 } }, 'Handling (min)')),
        React.createElement(View, { style: { alignItems: 'center' } }, React.createElement(Text, { style: { color: '#8B5CF6', fontSize: 16, fontWeight: '800' } }, secToMin(approachTime)), React.createElement(Text, { style: { color: theme.colors.textSecondary, fontSize: 10 } }, 'Approach (min)'))
      )
    ) : null,
    laps.length > 0 ? React.createElement(View, null,
      React.createElement(Text, { style: { fontSize: 13, fontWeight: '700', color: theme.colors.textPrimary, marginBottom: 8 } }, 'Recorded Laps (' + laps.length + ')'),
      laps.map(function(lap, idx) {
        return React.createElement(LapItem, { key: lap.id, lap: lap, index: idx, theme: theme, running: running, elements: elements, elemCounts: elemCounts, setElemCounts: setElemCounts, setLaps: setLaps, laps: laps });
      })
    ) : null
  );
};

module.exports = { LapItem: LapItem, StopwatchSection: StopwatchSection };
