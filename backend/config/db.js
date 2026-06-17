const mongoose = require('mongoose')

const connectDB = async () =>
{
try {
    const response = await mongoose.connect(process.env.MONGODB_URL)
    console.log("MongoDB Connected")
} catch (error) {
    console.log("mongo not conected",error)
    
}

}
module.exports = connectDB;