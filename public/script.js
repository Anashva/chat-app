const socket=io();

 $('#chat-box').hide();



$('#send-btn').on('click',()=>{
    const msg=$('#inpt').val();
    // console.log(msg)
    if(!msg){
        return
    }
    else{
    socket.emit('send-msg',{
        msg:msg
    })
}
    $('#inpt').val("");
})

socket.on('received-msg',(data)=>{
    console.log(data);
    $('#chat').append(`<li class="border mb-2 p-2 rounded-pill"><span class="fw-bold">${data.username}</span>->${data.msg}</li>`)
})




$('#login-btn').on('click',()=>{
    // console.log('clicked);
    const usernanme=$('#username').val();

    socket.emit('login',{
        username:usernanme
    })
    $('#login').hide();
     $('#chat-box').show();

    $('#username').val("");
})


