const mongoose=require("mongoose");


const memberSchema=
new mongoose.Schema({

tripId:String,

userName:String,

role:String,

task:String


});


module.exports=
mongoose.model(
"TripMember",
memberSchema
);