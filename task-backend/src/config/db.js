const mongoose=require("mongoose");

const connectDB=async ()=> {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/task_manager");
        console.log({message:"Database connected successfully."})
    }catch(error){
        console.log({message:"Database Connection failed."})
    }
}

module.exports=connectDB;