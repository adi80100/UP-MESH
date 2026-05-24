import { app } from "./app.js";
import dotenv from "dotenv";
import connectDB from "./src/db/db.js";

dotenv.config();
connectDB()
.then(()=>{
    app.listen(process.env.PORT||8000,()=>{
        console.log(`app is listening on ${process.env.PORT}`);
    })
})
.catch(()=>{
    console.log("connection failed");
})