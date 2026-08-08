
require("dotenv").config();

//mongoose 
const mongoose=require('mongoose');
const MONGODB_URL=process.env.MONGODB_URL
console.log(MONGODB_URL);
async function main(){
   await mongoose.connect(MONGODB_URL);
}

//use the sampleData
const initData=require('./data.js');

//use model
const Listing=require('../models/listing.js');
 
const initDB=async ()=>{
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>({
        ...obj,owner: "6a771bbb3a42fc49c1e2ab65"
    }));
    await Listing.insertMany(initData.data);
    console.log("Data is initialized..");
}


main()
.then(async ()=>{
    console.log("connection established successfully");
    await initDB();
})
.catch((err)=>{
    console.log(err);
})