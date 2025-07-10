const mongoose= require("mongoose")

function DBconnection(params) {
    mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log("Database connected successfully");
    })
}

module.exports= DBconnection