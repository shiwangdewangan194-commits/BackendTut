const mongoose = require("mongoose");


async function connectDB(){
    await mongoose.connect("mongodb+srv://tut:tGU9hc6lU5eH1kmV@cluster0.m4supnj.mongodb.net/new")
    console.log("Connected to DB")
};




module.exports = connectDB;