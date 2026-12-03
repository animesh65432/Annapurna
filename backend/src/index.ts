import config from "./config"
import express from "express"
import { errorMiddleware } from "./middleware"
import cors from "cors"
import router from "./router"

const app = express()
app.use(cors({
    origin: ["https://annapurna-ai.vercel.app", "http://localhost:3000", "http://localhost:5173"],
    credentials: true
}))
app.use(express.json({ limit: "20mb" }))
app.use(express.urlencoded({ extended: true }))
app.use(router)
app.use(errorMiddleware)


app.listen(config.PORT, () => {
    console.log(`Server is running on port ${config.PORT}`)
})

export default app