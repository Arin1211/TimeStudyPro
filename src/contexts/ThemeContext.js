var React = require('react');
var useState = React.useState;
var useMemo = React.useMemo;
var useCallback = React.useCallback;
var useContext = React.useContext;

var constants = require('../constants');
var primaryColor = constants.primaryColor;
var accentColor = constants.accentColor;
var backgroundColor = constants.backgroundColor;
var cardColor = constants.cardColor;
var textPrimary = constants.textPrimary;
var textSecondary = constants.textSecondary;
var borderColor = constants.borderColor;
var successColor = constants.successColor;
var errorColor = constants.errorColor;
var warningColor = constants.warningColor;

var ThemeContext = React.createContext({
  theme: {
    colors: {
      primary: primaryColor,
      accent: accentColor,
      background: backgroundColor,
      card: cardColor,
      textPrimary: textPrimary,
      textSecondary: textSecondary,
      border: borderColor,
      success: successColor,
      error: errorColor,
      warning: warningColor
    }
  },
  darkMode: true
});

var ThemeProvider = function(props) {
  var lightColors = {
    primary: primaryColor, accent: accentColor, background: '#F1F5F9', card: '#FFFFFF',
    textPrimary: '#0F172A', textSecondary: '#64748B', border: '#E2E8F0',
    success: successColor, error: errorColor, warning: warningColor
  };
  var darkColors = {
    primary: primaryColor, accent: accentColor, background: backgroundColor, card: cardColor,
    textPrimary: textPrimary, textSecondary: textSecondary, border: borderColor,
    success: successColor, error: errorColor, warning: warningColor
  };
  var darkModeState = useState(true);
  var darkMode = darkModeState[0]; var setDarkMode = darkModeState[1];
  var theme = useMemo(function() { return { colors: darkMode ? darkColors : lightColors }; }, [darkMode]);
  var toggleDarkMode = useCallback(function() { setDarkMode(function(p) { return !p; }); }, []);
  var value = useMemo(function() {
    return { theme: theme, darkMode: darkMode, toggleDarkMode: toggleDarkMode };
  }, [theme, darkMode, toggleDarkMode]);
  return React.createElement(ThemeContext.Provider, { value: value }, props.children);
};

var useTheme = function() { return useContext(ThemeContext); };

module.exports = { ThemeContext: ThemeContext, ThemeProvider: ThemeProvider, useTheme: useTheme };
