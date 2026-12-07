let passport = require('passport');
let LocalStrategy = require('passport-local').Strategy;
let bcrypt = require('bcryptjs');
let User = require('../models/user');

// How we check a username and password when someone logs in
passport.use(new LocalStrategy(async (username, password, done) => {
  try {
    let user = await User.findOne({ username: username });
    if (!user) {
      return done(null, false, { message: 'Wrong username or password.' });
    }

    // compare what they typed with the scrambled password in the database
    let matches = await bcrypt.compare(password, user.password);
    if (!matches) {
      return done(null, false, { message: 'Wrong username or password.' });
    }

    return done(null, user);
  }
  catch (err) {
    return done(err);
  }
}));

// After login we only keep the user's id in the session
passport.serializeUser((user, done) => {
  done(null, user._id.toString());
});

// On every page, use that id to get the user back from the database
passport.deserializeUser(async (id, done) => {
  try {
    let user = await User.findById(id);
    done(null, user);
  }
  catch (err) {
    done(err);
  }
});

module.exports = passport;