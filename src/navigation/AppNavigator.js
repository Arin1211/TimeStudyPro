var React = require('react');
var createStackNavigator = require('@react-navigation/stack').createStackNavigator;
var CardStyleInterpolators = require('@react-navigation/stack').CardStyleInterpolators;

var LoginScreen = require('../screens/LoginScreen');
var SignUpScreen = require('../screens/SignUpScreen');
var OTPScreen = require('../screens/OTPScreen');
var CreatePasswordScreen = require('../screens/CreatePasswordScreen');
var SuccessScreen = require('../screens/SuccessScreen');
var HomeScreen = require('../screens/HomeScreen');
var FormScreen = require('../screens/FormScreen/index');
var SavedStudiesScreen = require('../screens/SavedStudiesScreen');

var Stack = createStackNavigator();

var screenOptions = { headerShown: false };

var AppNavigator = function() {
  return React.createElement(Stack.Navigator,
    { initialRouteName: 'Login', screenOptions: screenOptions },
    React.createElement(Stack.Screen, { name: 'Login', component: LoginScreen }),
    React.createElement(Stack.Screen, { name: 'SignUp', component: SignUpScreen }),
    React.createElement(Stack.Screen, { name: 'OTPScreen', component: OTPScreen }),
    React.createElement(Stack.Screen, { name: 'CreatePasswordScreen', component: CreatePasswordScreen }),
    React.createElement(Stack.Screen, { name: 'SuccessScreen', component: SuccessScreen }),
    React.createElement(Stack.Screen, { name: 'MainApp', component: HomeScreen }),
    React.createElement(Stack.Screen, { name: 'FormScreen', component: FormScreen }),
    React.createElement(Stack.Screen, { name: 'SavedStudies', component: SavedStudiesScreen })
  );
};

module.exports = AppNavigator;
