let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');
let session = require('express-session');
let passport = require('./passport');
let requireAuth = require('./requireAuth');

let indexRouter = require('../routes/index');
let reportRouter = require('../routes/report');
let authRouter = require('../routes/auth');

let app = express();

const mongoose = require('mongoose');
let DB = require('./db');
mongoose.connect(DB.URI);
let mongoDB = mongoose.connection;
mongoDB.on('error', console.error.bind(console, 'Connection Error'));
mongoDB.once('open', () => {
  console.log('Connected to MongoDB Atlas');
});

// view engine setup
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.static(path.join(__dirname, '../node_modules')));

// login sessions
app.use(session({
  secret: process.env.SESSION_SECRET || 'foundit-dev-secret',
  saveUninitialized: false,
  resave: false
}));
app.use(passport.initialize());
app.use(passport.session());

// lets every page know who is logged in (null means nobody)
app.use(function(req, res, next) {
  res.locals.user = req.user || null;
  next();
});

app.use('/', indexRouter);
app.use('/', authRouter);
app.use('/report', requireAuth, reportRouter);

//tells Express to use the items router for any requests that start with /items. This means that if a user navigates to /items/edit/:id, the request will be handled by the items router.
let itemsRouter = require('../routes/items');//
app.use('/items', itemsRouter);//

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error', { title: 'Error' });
});

module.exports = app;