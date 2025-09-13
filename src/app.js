const express = require("express");
const connectDB = require("./config/database");
const app = express();

const User = require("./models/user");

app.post("/signup", async (req, res) => {
  const userObj = {
    firstName: "Vishesh",
    email: "Visshesh@gmail.com",
    password: "vishesh#1234",
    
  };

  // creating a new instance of User Model
  const user = new User(userObj);
  try {
    await user.save();
    res.send("User Added successfully");
  } catch (err) {
    res.status(400).send("error saving the user" + err.message);
  }
});

connectDB()
  .then(()=>{
    console.log("Database is connected");
    app.listen(7777, ()=>{
    console.log("Server is listening to port 7777 ...")
})
  })
  .catch((error)=>{
    console.error("Database cannot be installed")
  })

