// import mongoose 
const mongoose = require("mongoose");

// create team schema
const teamSchema =  mongoose.Schema({
    name: String,
    owner: String,
    fondation: Number,
    playersId: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Player"
        }
    ],
    stadiumId:{
           type: mongoose.Schema.Types.ObjectId,
           ref: "stadium"
    }
});

// create nom model
const team = mongoose.model("Team", teamSchema);

// export model 
module.exports= team;