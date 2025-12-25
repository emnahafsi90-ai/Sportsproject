//  import express module
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const multer = require('multer');
const path = require("path");
const jwt = require('jsonwebtoken');
const session = require('express-session');
const axios = require ('axios');


const mongoose = require('mongoose');
// sportDB le nom de BD
mongoose.connect('mongodb://127.0.0.1:27017/sportDB');


// create express app
const app = express();
// app configuration
app.use(cors());
// send json reponse to FE
app.use(express.json());
// Get Objet from Req
app.use(express.urlencoded({ extended: true }));

// multer configuration
app.use('/images', express.static(path.join('backend/uploads')))
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "backend/uploads");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

// configuration session
const secretKey = 'crococoder2025-session-sep';
app.use(session({
    secret: secretKey,
}));


// import models
const Match = require("./models/match");
const Team = require("./models/team");
const Player = require("./models/players");
const User = require("./models/user");
const Stadium = require('./models/stadium');
const player = require('./models/players');
const team = require('./models/team');


let matchTab = [
    { id: 1, teamsOne: "FCB", teamsTow: "MCD", scoreOne: 2, scoreTow: 3 },
    { id: 2, teamsOne: "FCB", teamsTow: "Ca", scoreOne: 5, scoreTow: 3 },
    { id: 3, teamsOne: "FCB", teamsTow: "CM", scoreOne: 2, scoreTow: 4 },
]

let teamTab = [
    { id: 1, name: "FCB", owner: "mohsen", fondation: 2023, players: [3, 2] },
    { id: 2, name: "CA", owner: "mahmoud", fondation: 2024, players: [1, 2] },
    { id: 3, name: "MCD", owner: "issam", fondation: 2020, players: [3, 5, 4] },
    { id: 4, name: "MCD", owner: "issam", fondation: 2020, players: [1, 4] },
    { id: 5, name: "MCD", owner: "issam", fondation: 2020, players: [2, 3] },

]
let playerTab = [
    { id: 1, name: "khaoula", age: 24, fondation: 2023, nbr: 5, teamId: 2 },
    { id: 2, name: "Emna", age: 28, fondation: 2021, nbr: 2, teamId: 1 },
    { id: 3, name: "dhia", age: 31, fondation: 2020, nbr: 11, teamId: 3 },
    { id: 4, name: "mohamed", age: 27, fondation: 1920, nbr: 1, teamId: 3 },
    { id: 5, name: "achref", age: 17, fondation: 1889, nbr: 12, teamId: 3 }

]

let userTab = [
    { id: 1, firstName: "khaoula", lastName: "massoudi", email: "khaoula@gmail.com", pwd: "12345", phone: 24123654 },
    { id: 1, firstName: "emna", lastName: "hafsi", email: "emna@gmail.com", pwd: "1345", phone: 94041530 },
    { id: 1, firstName: "achref", lastName: "hafsi", email: "achref@gmail.com", pwd: "12345", phone: 24158654 },


]


function generatedId(Tab) {
    let max;
    if (Tab.length == 0) {
        max = 0;
    } else {
        max = Tab[0].id;
        for (let i = 1; i < Tab.length; i++) {
            if (Tab[i].id > max) {
                max = Tab[i].id;
            }
        }
    }
    return max + 1;
}



// Business Logic Get All Matches
app.get('/matches', (req, res) => {
    console.log("Business Logic Get All Matches");
    Match.find().then(
        (data) => {
            console.log("here is data from matches collection ", data);
            res.json({ tab: data, nbr: data.length });
        }
    )
});

// Business Logic Get Matches By Id
// :id => dynamic paramettre
app.get('/matches/:id', (req, res) => {
    console.log("Business Logic Get Matches By Id");
    let matchId = req.params.id;
    console.log("here is Id", matchId);
    Match.findById(matchId).then(
        (data) => {
            console.log("here is data", data);
            if (data) {
                res.json({ obj: data })
            } else {
                res.json({ msg: "Match Not Found" });
            }

        }
    )
});

// Business Logic delete Matches
app.delete('/matches/:id', (req, res) => {
    console.log("Business Logic delete Matches By Id");
    let matchId = req.params._id;
    console.log("here is Id", matchId);
    Match.deleteOne(matchId).then(
        (deleteRes) => {
            console.log("here is deleteRes", deleteRes);
            if (deleteRes.deletedCount == 1) {
                res.json({ obj: "Delete with success", isDeleted: true })

            } else {
                res.json({ obj: `Match N° ${matchId} is Not Found To Delete`, isDeleted: false });

            }

        }
    )
});

// Business Logic Add New Matches
app.post('/matches', (req, res) => {
    console.log("Business Logic Add Matches");
    let matchObj = new Match(req.body);
    matchObj.save();
    res.json({ msg: "added with succes!" });

});

// Business Logic Edit Matches
app.put('/matches', (req, res) => {
    console.log("Business Logic Edit Matches");
    let newMatch = req.body;
    Match.updateOne({ _id: newMatch._id }, newMatch).then(
        (updateRes) => {
            console.log("here is updateRes", updateRes);
            if (updateRes.nModified == 1) {
                res.json({ msg: "Edited with sucess! " });
            } else {
                res.json({ msg: "Not Edited ! " });
            }
        }
    )
});


// Business Logic Get All Team 
app.get('/team', (req, res) => {
    console.log("Business Logic Get All team");
    Team.find().populate("playersId").then(
        (data) => {
            console.log("here is team from collection ", data);
            res.json({ tab: data, nbr: data.length });
        }
    )
});


// Business Logic Get Team By Id
// :id => dynamic paramettre
app.get('/team/:id', (req, res) => {
    console.log("Here Is Team By Id");
    let teamId = req.params.id;
    Team.findById(teamId).then(
        (data) => {
            console.log("here is data", data);
            if (data) {
                res.json({ obj: data })

            } else {
                res.json({ msg: "Team Not Found" });

            }

        }
    )
})

// Business Logic delete Matches
app.delete('/team/:id', (req, res) => {
    console.log("here Delet Team");
    let teamId = req.params.id;
    console.log("here is teamId", teamId);
    let msg ="";
    Player.deleteMany({tId: teamId}).then(
        (deletePlayerReponse) =>{
            console.log("here id delete player reponse" , deletePlayerReponse);
            if (deletePlayerReponse.deletedCount == 0) {
                msg = "Team Is Not Have A Many Player"
            } else {
                msg ="Player Delete With Success"
            }
            Team.deleteOne({_id : teamId}).then(
                (deleteTeamReponse) =>{
                    console.log("here is delete team reponse",deleteTeamReponse);
                    if (deleteTeamReponse.deletedCount == 0) {
                        res.json({teamId : "Team Not Deleted"})
                    } else {
                        res.json({teamId : "Team deleted with success", msgRes: msg})
                    }
                }
            )
        }

    )
})

// Business Logic Add New Team 
app.post('/team', (req, res) => {
    console.log("Here Is New Adeed Team ");
    let teamObj = new Team(req.body);
    teamObj.save();
    res.json({ msg: "Team Aded", teamTab });
})

// Business Logic Edit Team
app.put('/team', (req, res) => {
    console.log("Here Is Edit Team");
    let newTeam = req.body;
    Team.updateOne({ _id: newTeam._id }, newTeam).then(
        (updateRes) => {
            console.log("here is updateRes", updateRes);
            if (updateRes.nModified == 1) {
                res.json({ msg: "Edited With Sucess!" });

            } else {
                res.json({ msg: "Not Edited" });

            }

        }
    )
})


// Business Logic Get All Player 
app.get('/player', (req, res) => {
    console.log("Business Logic Get All Player");
    Player.find().populate("tId").then(
        (data) => {
            console.log("here is player from collection ", data);
            res.json({ tab: data, nbr: data.length });
        }
    )
});


// Business Logic Get Player By Id
// :id => dynamic paramettre
app.get('/player/:id', (req, res) => {
    console.log("Here Is player By Id");
    let playerId = req.params.id;
    Player.findById(playerId).then(
        (data) => {
            console.log("here is data", data);
            if (data) {
                res.json({ obj: data })

            } else {
                res.json({ msg: "Player Not Found" });

            }

        }
    )

})


// Business Logic delete Player
app.delete('/player/:id', (req, res) => {
    console.log("here Delet Team");
    let playerId = req.params.id;
    console.log("here is playerId", playerId);
    let idDeletePlayer = false;
    for (let i = 0; i < playerTab.length; i++) {
        if (playerTab[i].id == playerId) {
            playerTab.splice(i, 1);
            idDeletePlayer = true;
            break;
        }
    }
    if (idDeletePlayer) {
        res.json({ obj: "Delete with sucsses!" })
    } else {
        res.json({ msg: `Team N° ${playerId} Is Not Found To Delete` });
    }
})


// Business Logic Add New Player 
app.post('/player', (req, res) => {
    console.log("Here Is New Adeed player ");
    // Search Team By Id 
    Team.findById(req.body.teamId).then(
        (foundTeam) => {
            console.log("here is founTeam", foundTeam);
            // foundTeam ={name:..,age:...,position:...,nbr:...,_id:...,players:{}}
            let playerObj = new Player({
                name: req.body.name,
                age: req.body.age,
                nbr: req.body.nbr,
                position: req.body.position,
                // tId: ObjectId
                tId: foundTeam._id
                // req.body.teamId :string
            });
            playerObj.save(
                (err, succes) => {
                    console.log("here is succes", succes);
                    console.log("here is err", err);
                    if (err) {
                        res.json({ msg: "Player Not Saved" });
                    } else {
                        // affecter  playeers into team (playersId = [...,...,....,])
                        foundTeam.playersId.push(succes._id);
                        foundTeam.save();
                        res.json({ msg: "Player Saved With Succes!" });
                    }
                }
            );
        }
    )
    // let playerObj = new Player(req.body);
    // playerObj.save();
    // res.json({ msg: "Player Aded", playerTab });
})


// Business Logic Edit Player
app.put('/player', (req, res) => {
    console.log("Here Is Edit Palyer");
    let newPlayer = req.body;
    Player.updateOne({ _id: newPlayer._id }, newPlayer).then(
        (updateRes) => {
            console.log("here is updateRes", updateRes);
            if (updateRes.nModified == 1) {
                res.json({ msg: "Edited With Sucess!" });

            } else {
                res.json({ msg: "Not Edited!" });

            }

        }
    )
});

// Business Logic Search Matches Team solution 1
app.post('/matches/search', (req, res) => {
    console.log("here is Search");
    let temName = req.body.teamName;
    console.log("here is TeamName", temName);
    let result = [];
    console.log("here is result", result);
    for (let i = 0; i < matchTab.length; i++) {
        if (matchTab[i].teamsOne == temName ||
            matchTab[i].teamsTow == temName) {
            result.push(matchTab[i]);
        }
    }
    if (result.length > 0) {
        res.json({ tab: result });
    } else {
        res.json({ msg: "search invalide" })
    }
});


// Business Logic Search Matches Team solution 2
app.get('/matches/search/:name', (req, res) => {
    console.log("here is Search");
    let temName = req.params.name;
    console.log("here is TeamName", temName);
    let result = [];
    console.log("here is result", result);
    for (let i = 0; i < matchTab.length; i++) {
        if (matchTab[i].teamsOne == temName ||
            matchTab[i].teamsTow == temName) {
            result.push(matchTab[i]);
        }
    }
    if (result.length > 0) {
        res.json({ tab: result });
    } else {
        res.json({ msg: "search invalide" })
    }
});

// Business Logic Search player of Team 
app.get('/matches/searchByName/:playerName', (req, res) => {
    console.log("here is search By player name", req.params.playerName);
    let playerName = req.params.playerName;
    console.log("here is player name", playerName);
    let foundPlayer;
    let foundTeam;
    for (let i = 0; i < playerTab.length; i++) {
        if (playerTab[i].name == playerName) {
            foundPlayer = playerTab[i];
            console.log("here is player name", foundPlayer);
            break;
        }
    }
    for (let i = 0; i < teamTab.length; i++) {
        if (foundPlayer.teamId == teamTab[i].id) {
            foundTeam = teamTab[i];
            break;
        }
    }
    if (foundPlayer) {
        res.json({ obj: foundPlayer, t: foundTeam })
    } else {
        res.json({ msg: "search not valited" });
    }

});

// Business Logic Search team of players
app.get('/matches/searchName/:name', (req, res) => {
    console.log(" Business Logic Search team of players", req.params.name);
    let teamName = req.params.name;
    let foundTeam;
    let foundPlayer = [];
    for (let i = 0; i < teamTab.length; i++) {
        if (teamTab[i].name == teamName) {
            foundTeam = teamTab[i];
            break;
        }
    }
    console.log("here is found team", foundTeam);

    if (foundTeam) {
        for (let i = 0; i < foundTeam.players.length; i++) {
            let p = searchByName(foundTeam.players[i]);
            foundPlayer.push(p)

        }
        res.json({ team: foundTeam, players: foundPlayer });
    }
    else {
        res.json({ msg: "team not found!" });
    }

});

// search by name 
function searchByName(id) {
    let players;
    for (let i = 0; i < playerTab.length; i++) {
        if (playerTab[i].id == id) {
            players = playerTab[i];
            break;
        }
    }
    return players;
}

// Business Logic Signup (add users)
app.post('/user/signup', multer({ storage: storage }).single("img"), (req, res) => {
    console.log("here is user signup", req.body);
    let user = req.body;
    console.log("here is email", user);
    User.findOne({ email: user.email }).then(
        (data) => {
            console.log("here is data after search user by email", data);
            if (data) {
                res.json({ msg: "email already exsist", isAdded: false });
            } else {
                bcrypt.hash(req.body.password, 10).then(
                    (cryptedPwd) => {
                        console.log("here is pwd after crypter", cryptedPwd);
                        req.body.password = cryptedPwd;
                        req.body.photo = "http://localhost:3000/images/" + req.file.filename;
                        let userObj = new User(req.body);
                        userObj.save();
                        res.json({ msg: "user aded successfully", isAdded: true });
                    }
                )
            }
        }
    )

});

app.get('/user', (req, res) => {
    console.log("Business Logic Get All User");
    User.find().then(
        (data) => {
            console.log("here is data from matches collection ", data);
            res.json({ tab: data, nbr: data.length });
        }
    )
});

app.get('/user/:id', (req, res) => {
    console.log("Business Logic Get Matches By Id");
    let UserId = req.params.id;
    console.log("here is Id", UserId);
    User.findById(UserId).then(
        (data) => {
            console.log("here is data", data);
            if (data) {
                res.json({ obj: data })
            } else {
                res.json({ msg: "Match Not Found" });
            }

        }
    )
});

// Business Logic Login
// res 0: Email Invalid
// res 1: PWD Invalid
// res 2:  Welcome
app.post('/user/login', (req, res) => {
    console.log("here is login", req.body);
    let obj = req.body;
    console.log("here is obj", obj);
    User.findOne({ email: req.body.email }).then(
        (data) => {
            console.log("here is data", data);
            if (!data) {
                return res.json({ msg: " 0 " });

            } else {
                // check PWDS 
                bcrypt.compare(req.body.password, data.password).then(
                    (pwdResult) => {
                        // pwdresult: comparaison des pwds (true or false)
                        console.log("here is pwd result", pwdResult);
                        if (!pwdResult) {
                            res.json({ msg: "1" })
                        } else {
                            let userSend = {
                            fName: data.FirstName,
                            fLast: data.LastName,
                            fPhoto: data.photo,
                            fRole: data.role
                        }
                        const token = jwt.sign(userSend, secretKey, {expiresIn:'1h'});
                        console.log("here is token",token);
                            res.json({ msg: "2", user: token })
                        }
                    }
                )
            }
        }
    )

});


// Business Logic Get All Stadium
app.get('/stadium', (req, res) => {
    console.log("Business Logic Get All stadium");
    Stadium.find().then(
        (data) => {
            console.log("here is data from matches collection ", data);
            res.json({ tab: data, nbr: data.length });
        }
    )
});


// Business Logic Get Stadium By Id
// :id => dynamic paramettre
app.get('/stadium/:id', (req, res) => {
    console.log("Business Logic Get Matches By Id");
    let stadiumId = req.params.id;
    console.log("here is Id", stadiumId);
    Stadium.findById(stadiumId).then(
        (data) => {
            console.log("here is data", data);
            if (data) {
                res.json({ obj: data })
            } else {
                res.json({ msg: "Match Not Found" });
            }

        }
    )
});

// Business Logic delete Stadium
app.delete('/stadium/:id', (req, res) => {
    console.log("Business Logic delete Matches By Id");
    let stadiumId = req.params.id;
    console.log("here is Id", stadiumId);
    Stadium.deleteOne(stadiumId).then(
        (deleteRes) => {
            console.log("here is deleteRes", deleteRes);
            if (deleteRes.deletedCount == 1) {
                res.json({ obj: "Delete with success", isDeleted: true })

            } else {
                res.json({ obj: `Match N° ${stadiumId} is Not Found To Delete`, isDeleted: false });

            }

        }
    )


});


// Business Logic Add New Staduim
app.post('/stadium', (req, res) => {
    console.log("Business Logic Add Stadium");
    Team.findOne({ _id: req.body.tId }).then(
        (foundTeam) => {
            console.log("here is found Team", foundTeam);
            let stadiumObj = new Stadium({
                name: req.body,
                capacity: req.body,
                country: req.body,
                tId: foundTeam._id
            })
            stadiumObj.save(
                (err, succes) => {
                    if (err) {
                        res.json({ msg: "Stadium Not Saved" })
                    } else {
                        foundTeam.stadiumId = succes._id;
                        foundTeam.save();
                        res.json({ msg: "Stadium Saved With Succes" })
                    }
                }
            )
        }
    )

});

// Business Logic Edit Stadium
app.put('/stadium', (req, res) => {
    console.log("Business Logic Edit Stadium");
    let newStadium = req.body;
    Stadium.updateOne({ _id: newStadium._id }, newStadium).then(
        (updateRes) => {
            console.log("here is updateRes", updateRes);
            if (updateRes.nModified == 1) {
                res.json({ msg: "Edited with sucess! " });
            } else {
                res.json({ msg: "Not Edited ! " });
            }
        }
    )
});

// Business Logic Search Weather
app.post('/weather', (req,res) =>{
    console.log("Business Logic serach weather",req.body);
     let apiKey = "f4e9948d93515b71f1731c8b084f0d41";
     let apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${req.body.city}&appid=${apiKey}`
     axios.get(apiUrl).then(
        (apiReponse) =>{
            console.log("here is api reponse", apiReponse.data);
            let weatherObj ={
                temp: apiReponse.data.main.temp,
                pressurre: apiReponse.data.main.pressure,
                humidity: apiReponse.data.main.humidity,
                windSpeed: apiReponse.data.wind.speed,
            }
            console.log("here is waterObj",weatherObj);
            res.json({obj: weatherObj})
        }
     )
})

// make app importable to other files
module.exports = app;

