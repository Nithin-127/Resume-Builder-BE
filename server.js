// import json-server
const jsonServer = require('json-server')
// create a server
const server = jsonServer.create()
// middleware for configrations
const middleWare = jsonServer.defaults()
// creating paths and routes

const route = jsonServer.router('db.json')



server.use(middleWare)
server.use(route)


const PORT = process.env.PORT || 3000

server.listen(PORT,()=>{
    console.log("server is sucessfully rinning in ", PORT)
})