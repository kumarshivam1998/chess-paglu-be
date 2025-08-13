const express = require('express')
const http = require('http')
const cors = require('cors')
const { Server } = require('socket.io')

const app = express()
app.use(cors())
app.get('/', (req,res)=>res.send('Beautiful Chess Server'))

const server = http.createServer(app)
const io = new Server(server, { cors: { origin: '*' } })

io.on('connection', socket=>{
  console.log('client connected', socket.id)
  socket.on('move', data=>{
    socket.broadcast.emit('move', data)
  })
  socket.on('disconnect', ()=> console.log('client disconnected', socket.id))
})

const PORT = process.env.PORT || 3000
server.listen(PORT, ()=> console.log(`Server running on port ${PORT}`))
