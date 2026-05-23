import 'react-native-gesture-handler';
var React = require('react');
var NavigationContainer = require('@react-navigation/native').NavigationContainer;
var SafeAreaProvider = require('react-native-safe-area-context').SafeAreaProvider;

var ThemeProvider = require('./src/contexts/ThemeContext').ThemeProvider;
var AppProvider = require('./src/contexts/AppContext').AppProvider;
var AppNavigator = require('./src/navigation/AppNavigator');

var App = function() {
  return React.createElement(SafeAreaProvider, null,
    React.createElement(ThemeProvider, null,
      React.createElement(AppProvider, null,
        React.createElement(NavigationContainer, null,
          React.createElement(AppNavigator, null)
        )
      )
    )
  );
};

export default App;
