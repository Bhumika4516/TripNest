const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
require("dotenv").config();


const app=express();


app.use(cors());
app.use(express.json());


// MongoDB Connection

mongoose.connect(
process.env.MONGO_URL
)
.then(()=>{
console.log("MongoDB Connected");
})
.catch((err)=>{
console.log(err);
});


// Routes

app.get("/",(req,res)=>{

res.send("TripNest Milestone 3 Backend");

});



app.listen(5000,()=>{

console.log("Server running on port 5000");

});