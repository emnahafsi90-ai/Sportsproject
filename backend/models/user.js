//  import mongoose
const mongoose = require("mongoose");

// create user schema
const userSchema = mongoose.Schema({
    FirstName: String,
    LastName: String,
    email: String,
    password: String,
    phone: Number, 
    role: String,
    photo: String
});

// create nom de model
const user = mongoose.model("User", userSchema);

// export model
module.exports = user;