const mongoose = require ('mongoose');

const userSchema = new mongoose.Schema(
     {
    // User's full name (Registration)
    name: {
      type: String,
      required: true,
      trim: true
    },

    // User's email (Registration + Login)
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    // User's password (Registration + Login)
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false
    }
  },
  
);

const User = mongoose.model('User', userSchema);

module.exports = User;