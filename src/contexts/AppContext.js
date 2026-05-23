var React = require('react');
var useState = React.useState;
var useMemo = React.useMemo;
var useContext = React.useContext;

var AppContext = React.createContext({
  currentUser: null,
  setCurrentUser: function() {},
  studies: [],
  setStudies: function() {}
});

var AppProvider = function(props) {
  var userState = useState(null);
  var currentUser = userState[0]; var setCurrentUser = userState[1];
  var studiesState = useState([]);
  var studies = studiesState[0]; var setStudies = studiesState[1];
  var value = useMemo(function() {
    return { currentUser: currentUser, setCurrentUser: setCurrentUser, studies: studies, setStudies: setStudies };
  }, [currentUser, studies]);
  return React.createElement(AppContext.Provider, { value: value }, props.children);
};

var useApp = function() { return useContext(AppContext); };

module.exports = { AppContext: AppContext, AppProvider: AppProvider, useApp: useApp };
