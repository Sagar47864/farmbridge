const mongoose=require("mongoose");

const connectDB=async()=>{
    try{
        await mongoose.connect("mongodb+srv://sdn:ROYZTyCBEVyFkoNv@fb.jt7c8iu.mongodb.net/FB");
        console.log("MongoDB connected");
    }catch(error){
        console.log(error);
    }
}

module.exports=connectDB;