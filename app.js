const express=require('express');
const app=express();
const mongoose=require('mongoose');
let MONGO_URL="mongodb://127.0.0.1:27017/ai-retail";
const path=require("path");
app.set("views",path.join(__dirname,"/views"));





main()
.then(()=>{
    console.log("connection successful");
})
.catch((err)=>{
    console.log(err);
})
await mongoose.connect(MONGO_URL);

let port=3000;
app.set("view.engine","ejs");
app.listen(port,()=>{
    console.log(`app is listening on port ${port}`);
});