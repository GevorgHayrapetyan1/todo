import express from "express"
import cors from "cors"

import todosRoutes from "./routes/todos.routes.js"

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/todos", todosRoutes)

app.listen(3000, () => {
    console.log("🚀 Server is running")
})
