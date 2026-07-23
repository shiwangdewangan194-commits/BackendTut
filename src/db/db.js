const mongoose = require("mongoose");


async function connectDB(){
    await mongoose.connect("/new")
    console.log("Connect to DB")
}
connectDB()