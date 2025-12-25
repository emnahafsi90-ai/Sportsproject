//import mongoose  module
const mongoose = require("mongoose");

// create match schema
const matchSchema = mongoose.Schema({
    teamsOne: String,
    teamsTow: String,
    scoreOne: Number,
    scoreTow: Number
});

// create nom de model
const match = mongoose.model("Match", matchSchema);

// export match model
module.exports = match;