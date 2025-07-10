const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  UserName: {
    required: true,
    type: String,
  },
  Gmail: {
    required: true,
    type: String,
  },
  Passcode: {
    required: true,
    type: String,
  },
});

const userModel = mongoose.model("userdata", userSchema);

module.exports = userModel;
