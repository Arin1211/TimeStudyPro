// Stub implementations for platform-hooks
// Replace with real implementations (e.g. Supabase, expo-camera, expo-sharing) as needed

var React = require('react');
var useState = React.useState;
var useEffect = React.useEffect;

var useQuery = function(table, filters, options) {
  var dataState = useState(null);
  var data = dataState[0]; var setData = dataState[1];
  var loadingState = useState(false);
  var loading = loadingState[0];
  var refetch = function() {};
  return { data: data, loading: loading, refetch: refetch };
};

var useMutation = function(table, operation) {
  var mutate = function(payload) {
    return Promise.resolve(payload);
  };
  return { mutate: mutate, loading: false, error: null };
};

var useCamera = function() {
  var photoState = useState(null);
  var photo = photoState[0]; var setPhoto = photoState[1];
  var errorState = useState(null);
  var error = errorState[0];
  var takePhoto = function() {};
  var pickImage = function(options) {};
  return { photo: photo, takePhoto: takePhoto, pickImage: pickImage, error: error };
};

var useShare = function() {
  var share = function(options) {
    if (typeof window !== 'undefined') {
      window.alert(options && options.message ? options.message : 'Share');
    }
    return Promise.resolve();
  };
  return { share: share };
};

module.exports = { useQuery: useQuery, useMutation: useMutation, useCamera: useCamera, useShare: useShare };
