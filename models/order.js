const mongoose=require("mongoose");

const orderSchema=new mongoose.Schema({
    username:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    product:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Product",
        required:true
    },bill:{
        type:Number,
    }
});
module.exports=mongoose.model("Order",orderSchema);