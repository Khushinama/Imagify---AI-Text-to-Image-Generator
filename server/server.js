import express from "express"
import cors from 'cors'
import 'dotenv/config'
import connectDB from "./config/mongodb.js"
import userModel from "./models/userModel.js"
import userRouter from "./routes/userRoutes.js"
import imageRouter from "./routes/imageRoutes.js"

const PORT = process.env.PORT || 4000
const app = express()

const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'token']
}

app.use(express.json())
app.use(cors(corsOptions))

await connectDB()

app.use('/api/user',userRouter)
app.use('/api/image',imageRouter)
app.get('/', (req, res) => res.send('API Working'))

app.listen(PORT , ()=>{
    console.log("Server running on PORT "+ PORT)
})
