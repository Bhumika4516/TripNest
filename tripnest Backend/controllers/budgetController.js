const Budget=require("../models/Budget");


//create budget

exports.createBudget=async(req,res)=>{

try{

const budget=new Budget(req.body);

budget.remainingAmount=
budget.totalBudget-budget.spentAmount;


await budget.save();

res.json(budget);


}
catch(error){

res.status(500).json(error);

}

}