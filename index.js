import express from "express"
import dotenv from "dotenv"
import { connectDB } from "./config/connectdb.js"
import cors from "cors"
import userRoutes from "./routes/user.routes.js"
import entryRoutes from "./routes/entry.routes.js"

const app = express()
dotenv.config()

connectDB()

app.use(express.json());
app.use(cors());


app.get("/",(req,res)=>{
    res.send("server is running")
})

app.use("/api/users", userRoutes)
app.use("/api/entries", entryRoutes)

const PORT = process.env.PORT || 5001

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})