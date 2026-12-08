const dotenv = require('dotenv')
dotenv.config()

const authmiddleware = require('./MIDDLEWARE/authmiddleware')
const adminmiddleware = require("./MIDDLEWARE/adminmiddleware")
const express = require('express')
const mongoose = require('mongoose')
const  cors = require('cors')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const app = express();

app.use(express.json())

app.use(cors())

mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log("mongodb connected");
    
}).catch((err)=>{
    console.log("not connected");
    
})

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
         type:String,
        required:true,
    },
    role:{
        type:String,
        default:"user"
    }
})

const User = mongoose.model("User",userSchema)

app.post("/signup",async(req,res)=>{
        const {username,password,role} = req.body

        const hashedpwd = await bcrypt.hash(password,10)

        await User.create({
            username:username,
            password:hashedpwd,
            role:role || "user"
        })

        res.send("user created successfully")
})

app.post("/login",async(req,res)=>{
        const {username,password} = req.body

         const user = await User.findOne({username})

         if (!user) {
            return res.status(404).json({
                message: "user not found"
            })
        }

         const isMatch = await bcrypt.compare(password,user.password)

          if (!isMatch) {
            return res.status(401).json({
                message: "incorrect password"
            })
        }

          const token = jwt.sign(
            {
                username:user.username,
                role:user.role
            },
            process.env.JWT_SECRET
          )
          res.send({messsage:' successfully login',token})

 })

  app.get("/profile", authmiddleware, (req, res) => {
     res.send("profile data is fetched");
});

  app.get("/dashbord",authmiddleware,(req,res)=>{
    res.send("dashbord route")
  })

   app.get("/admin",authmiddleware,adminmiddleware,async(req,res)=>{
    
    const users = await User.find()

    res.json(users)
  })

  app.delete("/admin/:id",authmiddleware,adminmiddleware,async(req,res)=>{
    
      await User.findByIdAndDelete(req.params.id);

    res.send({
        message:"user deleted"
    });
  })

 
  

 app.listen(process.env.PORT,()=>{
    console.log('server running');
    
 })