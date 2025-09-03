const express=require('express');
const app=express();
const http=require('http');
const server=http.createServer(app);//request listner
const path=require('path');
const socketio=require('socket.io')
const io=socketio(server);//create web socket for us, io is object


const users={}


// for static files
app.use('/',express.static(path.join(__dirname,'public')))



io.on('connection',(socket)=>{//connection is fixed  event and cannot be change
    console.log(`connection established at ${socket.id}`);
    socket.on('send-msg',(data)=>{
        // console.log(data)

        // socket.emit('received-msg',{
        io.emit('received-msg',{
            msg:data.msg,
            id:socket.id,
            username:users[socket.id]
        })
    })//listen to some event


    socket.on('login',(data)=>{
        // console.log(data);
        users[socket.id]=data.username;//mapping socket id with username
    })

})

















const port=process.env.PORT || 3000;

server.listen(port,()=>{
    console.log("server connect at port 3000")
})





