import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN
}))

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public")) // folder name where images, files, fevicon are kept
app.use(cookieParser())


//import router
import userRouter from "./routes/user.routes.js"

//route declaration
//here use is used instead of get because we have segregated routes and controller so middleware wil come in picture
app.use("/api/v1/users", userRouter)

//https://localhost:8000/api/v1/users/register
export {app}