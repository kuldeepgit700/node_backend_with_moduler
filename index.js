import express from "express";
import dotenv from 'dotenv';
dotenv.config()

const app = express();


const PORT = process.env.PORT || 3200;


app.get("/", (req, res)=>{
   res.send("Hi there how are you!");
})

app.listen(PORT, ()=>{
    console.log(`your server is running on port ${PORT}`);
})


