// server.js
const express = require("express")
const userRoute = require("./routes/user.routes")
const urlRoute = require("./routes/url.routes")
const cookieParser = require("cookie-parser")
const {redirectFunction} = require("./controllers/url.controller")

const app = express()
const PORT = 8000


// --------------------------  MIDDLEWARES
app.use(express.json())
app.use(cookieParser())


// --------------------------  ROUTES
app.use("/user", userRoute)
app.use("/url", urlRoute)

// --------------------------  API
app.get("/:shortId", redirectFunction)


app.listen(PORT, ()=>{console.log(`you server is up and ruining on port ${PORT}`)})