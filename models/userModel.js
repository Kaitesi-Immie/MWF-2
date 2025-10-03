const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  role: {
    type: String,
    enum: ["manager", "attendant"], // define roles
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Add passport-local-mongoose plugin
userSchema.plugin(passportLocalMongoose, {
  usernameField: 'email', // use email as username
  errorMessages: {
    UserExistsError: 'A user with the given email is already registered.'
  }
});

const User = mongoose.model("User", userSchema);
module.exports = User;
