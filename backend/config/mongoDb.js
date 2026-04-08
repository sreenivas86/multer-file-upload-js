const mongoose =require('mongoose');


const mongoDb=()=>{
    mongoose.connect('mongodb://127.0.0.1:27017/blog').then(()=>{
        console.log('mongodb connected sucsessfully')
    }).catch((err)=>{
        console.log("error is: ",err)
    })
    
}

module.exports=mongoDb