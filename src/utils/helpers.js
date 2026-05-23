var constants = require('../constants');
var ELEMENTS_BY_OP = constants.ELEMENTS_BY_OP;
var ELEMENTS_COMMON = constants.ELEMENTS_COMMON;

function pad2(n) { return n < 10 ? '0' + n : String(n); }

function formatTime(totalMs) {
  var s = Math.floor(totalMs / 1000);
  var ms = Math.floor((totalMs % 1000) / 10);
  var m = Math.floor(s / 60);
  s = s % 60;
  return pad2(m) + ':' + pad2(s) + '.' + pad2(ms);
}

function secToMin(sec) { return (sec / 60).toFixed(2); }

function generateOTP() { return String(Math.floor(100000 + Math.random() * 900000)); }

function validateEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

function validatePassword(pw) { return pw.length >= 8 && /[0-9]/.test(pw) && /[^a-zA-Z0-9]/.test(pw); }

function getToday() {
  var d = new Date();
  return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear();
}

function makeId() { return Date.now().toString(36) + Math.random().toString(36).substr(2, 5); }

function getElementsForOp(op) {
  var specific = ELEMENTS_BY_OP[op] || [];
  return ELEMENTS_COMMON.concat(specific);
}

module.exports = {
  pad2: pad2,
  formatTime: formatTime,
  secToMin: secToMin,
  generateOTP: generateOTP,
  validateEmail: validateEmail,
  validatePassword: validatePassword,
  getToday: getToday,
  makeId: makeId,
  getElementsForOp: getElementsForOp
};
