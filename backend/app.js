import express from "express";
const app = express();
import cors from "cors";
import errorHandler from "./src/middleware/errorHandler.js";
import routes from "./src/routes/apiRoutes.js";
app.use(express.json());

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use("/api", routes);

app.use(errorHandler);
export  {app};