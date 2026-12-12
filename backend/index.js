// import express from 'express'
// import 'dotenv/config'
// import connectDB from './database/db.js'
// import authRoute from './routes/authRoute.js'
// import websiteRoute from './routes/websiteRoute.js'
// import paymentRoute from './routes/paymentRoute.js'
// import cookieParser from 'cookie-parser'
// import cors from 'cors'

// const app = express()
// const PORT = process.env.PORT || 3000

// //middleware
// app.use(express.json())
// app.use(cookieParser())
// app.use(cors({
//     origin: [
//         "http://localhost:5173",
//         "https://doraai-1.onrender.com"
//     ],
//     credentials: true
// }));


// app.use('/api/auth', authRoute)
// app.use('/api/website', websiteRoute)
// app.use('/api/payment', paymentRoute)


// app.listen(PORT, () => {
//     connectDB()
//     console.log(`Server is listening at port : ${PORT}`)
// })



// // Server -> express
// import express from 'express'
// import 'dotenv/config'
// import connectDB from './database/db.js'
// import authRoute from "./routes/authRoute.js"
// import websiteRoute from "./routes/websiteRoute.js"
// import paymentRoute from "./routes/paymentRoute.js"
// import cookieParser from 'cookie-parser'
// import cors from 'cors'

// console.log("Key loaded:", !!process.env.OPENROUTER_API_KEY);
// console.log(process.env.OPENROUTER_API_KEY ? "API KEY FOUND" : "API KEY NOT FOUND");

// // const app = (express.json())

// const app = express();

// app.use(express.json());

// const PORT = process.env.PORT || 3000

// //middleware
// app.use(express.json())
// app.use(cookieParser())
// app.use(cors({
//     origin: "http://localhost:5173",
//     credentials: true
// }))

// //optinal
// app.use(cors({
//     origin: "http://localhost:5173",
//     credentials: true,
//     exposedHeaders: [
//         "request-id",
//         "x-rtb-fingerprint-id"
//     ]
// }));

// app.use(express.json());
// app.use(cookieParser());

// // app.use(express.json());

// app.use('/api/auth', authRoute)
// app.use('/api/website', websiteRoute)
// app.use('/api/payment', paymentRoute)


// //http://localhost:5173/api/auth/google

// app.listen(PORT, () => {
//     connectDB()
//     console.log(`Server is listening at port : ${PORT}`);
// })



import 'dotenv/config'
import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import connectDB from './database/db.js'
import authRoute from './routes/authRoute.js'
import websiteRoute from './routes/websiteRoute.js'
import paymentRoute from './routes/paymentRoute.js'

const app = express()
const PORT = process.env.PORT || 8000

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}))

app.use('/api/auth', authRoute)
app.use('/api/website', websiteRoute)
app.use('/api/payment', paymentRoute)

app.listen(PORT, () => {
    connectDB()
    console.log(`Server is listening at port : ${PORT}`)
})


