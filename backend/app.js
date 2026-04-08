const mongoose =require('mongoose');
const express =require("express");
const dotenv=require('dotenv').config();
const multer=require('multer')
const mongoDb =require('./config/mongoDb')
const Image=require('./models/ImageModel')
const cors=require('cors')

mongoDb()
const app=express();
app.use(cors())
app.get("/",(req,res)=>{
    res.json({message:" the server is started"})
})
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, './uploads')
    },
    filename: function (req, file, cb) {
      
      cb(null, Date.now()+ "-" + file.originalname)
    }
  })
  
  const upload = multer({ storage: storage })
  //upload imagae url
  app.post("/single", upload.single("image"),async(req,res)=>{

    try {
	
        const {filename,path}=req.file;
	
        const image=await Image.create({path,filename})
        console.log(image)
        return res.status(201).json({message:'uploaded sucess fully'}) 
        
    } catch (error) {
	
       return res.status(400).json({message:error.message})
    }
  })

const port=process.env.PORT || 5000
// server
app.listen(port,()=>{console.log("server is started on port  is  " ,port)})
