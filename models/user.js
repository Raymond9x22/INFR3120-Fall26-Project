let mongoose = require('mongoose');

// One person who has an account on FoundIt
let userModel = mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, trim: true },
  // we never save the real password, only the scrambled (hashed) version
  password: { type: String, required: true },
  created: { type: Date, default: Date.now }
},
{
  collection: "users"
});

module.exports = mongoose.model('User', userModel);