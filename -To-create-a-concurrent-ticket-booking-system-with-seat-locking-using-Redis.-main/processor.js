module.exports = {
  $randomString: function() {
    return 'user_' + Math.random().toString(36).substring(7);
  },
  $randomNumber: function(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
};
