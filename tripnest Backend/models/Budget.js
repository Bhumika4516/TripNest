const mongoose=require("mongoose");


const budgetSchema=new mongoose.Schema({

tripId:{
type:String,
required:true
},

totalBudget:{
type:Number,
required:true
},

spentAmount:{
type:Number,
default:0
},

remainingAmount:{
type:Number
}

});


module.exports=mongoose.model("Budget",budgetSchema);