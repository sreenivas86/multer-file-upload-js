const mongoose=require('mongoose');


const imageSchema=mongoose.Schema({
    path:{
        type:String,
        required:true,
    },
    filename:{
        type:String,
        required:true,
    }
},{timestamps:true})


module.exports=mongoose.model("Image",imageSchema);