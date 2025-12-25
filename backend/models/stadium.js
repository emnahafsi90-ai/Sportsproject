//import mongoose  module
const mongoose = require("mongoose");

// create match schema
const stadiumSchema = mongoose.Schema({
    name: String,
    capacity: Number,
    contry: String,
    tId: {
        type:mongoose.Schema.Types.ObjectId,
        ref: "Team"
    }
});

// create nom de model
const stadium = mongoose.model("Stadium", stadiumSchema);

// export match model
module.exports = stadium;