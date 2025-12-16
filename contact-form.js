let fname=document.getElementById('fname')
let lname=document.getElementById('lname')
let email=document.getElementById('email')
let mobile=document.getElementById('mobile')
let textAreaMessage=document.getElementById('message')
let message=document.getElementById('msg')
let buttonSend=document.getElementById('btn-send')

let emailReg=/[a-zA-Z0-9]+@[a-z]+\.[a-z]+/



buttonSend.addEventListener("click",function(e){
    e.preventDefault()
    if(emailReg.test(email.value) && Number.isFinite(+mobile.value)){

        setTimeout(()=>{
             message.innerText="Your message is being sent..."

             setTimeout(()=>{
                message.innerText="Your message has be sent successfully!"
               setTimeout(()=>{
                    window.location.reload()
               },3000)
             },5000)
             
        },500)
       
    }
    
    else{
        message.innerText="not sent."
    }

   

})
    





