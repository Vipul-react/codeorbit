const express = require("express");
const connectDB = require("./config/database");
const app = express();

const User = require("./models/user");

app.use(express.json());

app.post("/signup", async (req, res) => {

    const userObj = req.body;
  // creating a new instance of User Model
  const user = new User(userObj);
  try {
    await user.save();
    res.send("User Added successfully");
  } catch (err) {
    res.status(400).send("error saving the user" + err.message);
  }
});

app.get("/feed", async (req, res)=>{
  try{
    const users = await User.find();
    if(users.length == 0){
      return res.status(400).json({error: "user not found"})
    }
    res.status(200).json(users);

  }catch(err){
    console.log(err);
    res.status(400).json({error: err});
  }
})

app.get("/user", async(req,res)=>{
  const userEmail = req.body.email;
  try{
    const users = await User.findOne({email : userEmail});
    if(users.length==0){
      return res.status(400).json({error: "user not found"});
    }
    res.status(200).json(users);
  }catch(err){
    console.log(err);
    res.status(400).json({error: err})
  }
})

app.delete("/user", async(req,res)=>{
  const userEmail = req.body.email;
  try{
    const user = await User.findOneAndDelete({email : userEmail});
    if(user.length==0){
      return res.status(400).json({error: "user not found"});
    }
    res.status(200).json({deletedUser: `delete user is ${user.firstName}`});
  }catch(err){
    console.log(err);
    res.status(400).json({error: err})
  }
})

app.patch("/user", async(req,res)=>{
  const userId = req.body.userId;
  const data = req.body;
  try{
    const user = await User.findByIdAndUpdate({_id: userId}, data);
    res.send("user updated succesfully")
  }catch(err){
    res.status(400).send(err);
  }
})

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

