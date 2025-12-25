//  import mongoose
const mongoose = require("mongoose");

// create player schema
const playerSchema = mongoose.Schema({
    name: String,
    age: Number,
    position: String,
    nbr: Number,
    // tId: FK valeur est recuperer d'un _id d'un type Object Id
    tId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team"
    }
});

// create nom de model
const player = mongoose.model("Player", playerSchema);

// export model
module.exports = player;