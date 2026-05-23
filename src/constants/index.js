var Dimensions = require('react-native').Dimensions;
var Platform = require('react-native').Platform;

// Theme colors
var primaryColor = '#1E40AF';
var accentColor = '#FBBF24';
var backgroundColor = '#0F172A';
var cardColor = '#1E293B';
var textPrimary = '#F1F5F9';
var textSecondary = '#94A3B8';
var borderColor = '#334155';
var successColor = '#34D399';
var errorColor = '#F87171';
var warningColor = '#FBBF24';
var designStyle = 'professional';

// Safe dimension getter: on web, Dimensions may return 0 before layout.
// We fall back to a reasonable default (375x812) and let components use flex where possible.
var _dims = Dimensions.get('window');
var WINDOW_WIDTH = (_dims.width > 0 ? _dims.width : 375);
var WINDOW_HEIGHT = (_dims.height > 0 ? _dims.height : 812);
var HEADER_HEIGHT = 64;
var TAB_MENU_HEIGHT = 0;
var SCROLL_EXTRA_PADDING = 20;
var WEB_TAB_MENU_PADDING = 20;
var FAB_SPACING = 16;

// Operations
var OPERATIONS = [
  { key: 'Hobbing', label: 'Hobbing', icon: 'cog', iconFamily: 'MaterialCommunityIcons', color: '#3B82F6', image: 'IMAGE:gear-hobbing-machine-manufacturing' },
  { key: 'Shaping', label: 'Shaping', icon: 'scissors-cutting', iconFamily: 'MaterialCommunityIcons', color: '#8B5CF6', image: 'IMAGE:gear-shaping-machine-cutting' },
  { key: 'Shaving', label: 'Shaving', icon: 'content-cut', iconFamily: 'MaterialCommunityIcons', color: '#EC4899', image: 'IMAGE:gear-shaving-tool-precision' },
  { key: 'Turning', label: 'Hard Turning', icon: 'rotate-3d-variant', iconFamily: 'MaterialCommunityIcons', color: '#EA580C', image: 'IMAGE:cnc-lathe-turning-machine-tool' },
  { key: 'OD Grinding', label: 'OD Grinding', icon: 'circle-outline', iconFamily: 'MaterialCommunityIcons', color: '#10B981', image: 'IMAGE:od-grinding-wheel-machine-manufacturing' },
  { key: 'ID Grinding', label: 'ID Grinding', icon: 'circle-slice-4', iconFamily: 'MaterialCommunityIcons', color: '#06B6D4', image: 'IMAGE:internal-grinding-machine-bore' },
  { key: 'Gear Grinding', label: 'Gear Grinding', icon: 'cog-sync', iconFamily: 'MaterialCommunityIcons', color: '#D97706', image: 'IMAGE:gear-grinding-machine-precision' }
];

var ELEMENTS_COMMON = ['Job Loading', 'Door Close', 'Clamping', 'Approach', 'Machine Start', 'Retract and Approach', 'Retract', 'Unclamp', 'Door Open', 'Unload', 'Gauging', 'Automation', 'Miscellaneous'];
var ELEMENTS_BY_OP = {
  'Hobbing': ['First Cut', 'Second Cut'],
  'Shaping': ['First Cut', 'Second Cut'],
  'Shaving': ['Cutting Time'],
  'Turning': ['Bore Turning', 'Front Face Turning', 'Back Face Turning', 'Retract Tool'],
  'ID Grinding': ['Rough Bore', 'Finish Bore', 'Face', 'Dressing'],
  'OD Grinding': ['OD Grinding', 'Flagging', 'Face', 'Dressing'],
  'Gear Grinding': ['Meshing Sensor & Wheel Approach', 'Grinding', 'Dressing']
};

var HANDLING_ELEMENTS = ['Job Loading', 'Unload', 'Machine Start', 'Door Open', 'Gauging'];
var APPROACH_ELEMENTS = ['Approach', 'Retract', 'Retract and Approach'];
var MISC_ELEMENTS = ['Miscellaneous'];
var DRESSING_ELEMENTS = ['Dressing'];
var NO_COUNT_ELEMENTS = ['Retract and Approach'];

module.exports = {
  primaryColor: primaryColor,
  accentColor: accentColor,
  backgroundColor: backgroundColor,
  cardColor: cardColor,
  textPrimary: textPrimary,
  textSecondary: textSecondary,
  borderColor: borderColor,
  successColor: successColor,
  errorColor: errorColor,
  warningColor: warningColor,
  designStyle: designStyle,
  WINDOW_WIDTH: WINDOW_WIDTH,
  WINDOW_HEIGHT: WINDOW_HEIGHT,
  HEADER_HEIGHT: HEADER_HEIGHT,
  TAB_MENU_HEIGHT: TAB_MENU_HEIGHT,
  SCROLL_EXTRA_PADDING: SCROLL_EXTRA_PADDING,
  WEB_TAB_MENU_PADDING: WEB_TAB_MENU_PADDING,
  FAB_SPACING: FAB_SPACING,
  OPERATIONS: OPERATIONS,
  ELEMENTS_COMMON: ELEMENTS_COMMON,
  ELEMENTS_BY_OP: ELEMENTS_BY_OP,
  HANDLING_ELEMENTS: HANDLING_ELEMENTS,
  APPROACH_ELEMENTS: APPROACH_ELEMENTS,
  MISC_ELEMENTS: MISC_ELEMENTS,
  DRESSING_ELEMENTS: DRESSING_ELEMENTS,
  NO_COUNT_ELEMENTS: NO_COUNT_ELEMENTS
};
