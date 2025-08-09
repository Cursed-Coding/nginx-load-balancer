const express=require('express');
const path =require('path');

const app =express();
const port=3300;

const runningApp =process.env.APP_NAME

// app.use("/images",express.static(path.join(__dirname,"images")));

app.use("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
    console.log(`request served by node js ${runningApp}`);
})

app.listen(port,()=>{
    console.log(`${runningApp} is running on port ${port}`);
})