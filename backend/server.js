
const express =require('express')
const app = express();
const connectDB = require('./config/db')


require('dotenv').config();

connectDB();
const port = process.env.PORT;

app.get('/',(req,res)=>{

    res.send("This is backend ")
})

app.get('/about' , (req,res) =>{
    res.send("this about page")
})


app.listen(port,() =>{

    console.log(`http://localhost:${port}`)
})