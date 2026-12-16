import dns from "node:dns";
dns.setServers(["8.8.8.8","1.1.1.1"])
import dotenv from "dotenv";

import mongoose from "mongoose";
import { DB_NAME } from "./constans.js";
import connectDB from "./db/index.js";

dotenv.config({
    path: './.env'
})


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