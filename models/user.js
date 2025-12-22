const mongoose=require('mongoose');

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    contactNo:{
        type:Number
    }
});

module.exports=mongoose.model("User",userSchema);