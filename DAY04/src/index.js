require('dotenv').config({path: './env'})

import mongoose from "mongoose ";
import { DB_NAME } from "./constans";
import connectDB from "./db";



connectDB()


/*
import express from "express"
const app=express()
//()() execute immediately
;( async () => {
    try {
      await  mongoose.connect(`${process.env.MONGODB_URI}/$
            {DB_NAME}`)
            app.on("error",(error)=>{
                console.log("ERRR:",error);
                throw error
            })

            app.listen(process.env.PORT, ()=>{
                console.log(`App is listening to code ${process.env.PORT}`);
            })

    } catch (error) {
        console.error("ERROR: ",error)
        throw err
    }
})()
    */