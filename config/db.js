const mongoose=require('mongoose')
// const dotenv=require('dotenv')
// dotenv.config({path:'./config.env'})
const connectdb=async () => {
    try {
        console.log(process.env.CONNECTION_STRING)
        await mongoose.connect(process.env.CONNECTION_STRING)
        console.log("server is connected")
        
    } catch (error) {
            console.error(" MongoDB Connection Failed", error)   
            process.exit(1)   
    }
    
};
module.exports=connectdb;