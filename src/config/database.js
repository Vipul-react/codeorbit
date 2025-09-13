const mongoose = require("mongoose");

const connectDB = async()=>{
    await mongoose.connect("mongodb+srv://vipul:tBPJ2gwf0FncdkgE@learningnode.hyhubmn.mongodb.net/");
}


module.exports = connectDB;