require("dotenv").config()
const { Server } = require('socket.io')
const app = require('./src/app')
const http = require('http')
const connectDB = require('./src/config/db')


const server = http.createServer(app)

const io = new Server(server)

io.on("connection", (socket) => {

   io.emit("message", "Hello from server!!!")

  console.log("connected", socket.id)

  socket.on("message", (message) => {
    console.log('client says:', message)
  })
})





const startServer = async () => {
  await connectDB()
  server.listen(5000, () => {
    console.log("server is listening on port 5000")
  })
}

startServer().catch((error) => {
  console.error("Unable to start server:", error)
  process.exitCode = 1
})