let express = require('express');
let router = express.Router();
let bcrypt = require('bcryptjs');
let passport = require('../config/passport');
let User = require('../models/user');

/* GET - show the login page */
router.get('/login', function(req, res, next) {
  if (req.isAuthenticated()) {
    return res.redirect('/');
  }
  res.render('login', { title: 'Login', message: req.query.message || '' });
});

/* POST - check the username and password */
router.post('/login', function(req, res, next) {
  passport.authenticate('local', function(err, user, info) {
    if (err) { return next(err); }
    if (!user) {
      return res.render('login', { title: 'Login', message: info.message });
    }
    req.login(user, function(err) {
      if (err) { return next(err); }
      res.redirect('/');
    });
  })(req, res, next);
});

/* GET - show the register page */
router.get('/register', function(req, res, next) {
  if (req.isAuthenticated()) {
    return res.redirect('/');
  }
  res.render('register', { title: 'Register', message: '' });
});

/* POST - make a new account and save it to MongoDB */
router.post('/register', async (req, res, next) => {
  try {
    let username = req.body.username;
    let email = req.body.email;
    let password = req.body.password;
    let confirmPassword = req.body.confirmPassword;

    if (password !== confirmPassword) {
      return res.render('register', { title: 'Register', message: 'The passwords do not match.' });
    }

    let taken = await User.findOne({ username: username });
    if (taken) {
      return res.render('register', { title: 'Register', message: 'That username is already taken.' });
    }

    // scramble the password before saving it
    let hashedPassword = await bcrypt.hash(password, 10);

    let newUser = await User.create({
      username: username,
      email: email,
      password: hashedPassword
    });

    // log them in right away after they register
    req.login(newUser, function(err) {
      if (err) { return next(err); }
      res.redirect('/');
    });
  }
  catch (err) {
    console.log(err);
    res.render('register', { title: 'Register', message: 'Error on Server' });
  }
});

/* GET - log the user out */
router.get('/logout', function(req, res, next) {
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/');
  });
});

module.exports = router;