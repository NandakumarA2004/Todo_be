//import json-server
const jsonServer = require('json-server')

//create a server
const server = jsonServer.create()

// middlewares for configsv- likes just  parsing, stringify , resourse, sharing b/w orgins etc.

const middleware= jsonServer.defaults()

//path to database
const route = jsonServer.router('db.json')

//using middleware and route in the server
server.use(middleware)
server.use(route)

//port to run the server
const PORT = process.env.PORT || 3000

server.listen(PORT,()=>{
    console.log("server is successfully running",PORT)
})