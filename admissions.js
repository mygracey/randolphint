let buttonSubmission=document.querySelector('.btn-submit-form')
let email=document.getElementById('email')
let mobile=document.getElementById('mobile')
let message=document.getElementById('msg')


let emailRegex=/[a-zA-Z0-9]+@[a-z]+\.[a-z]+/

buttonSubmission.addEventListener('click',function(e){
    e.preventDefault()

    if(!emailRegex.test(email.value)){
        message.innerText="Please enter a valid email address eg test@test.com"
        message.style.color="red"
    }
    else if(!Number.isFinite(+mobile.value)){
        message.innerText="Please enter numbers only and not text."
    }
    else{
        setTimeout(()=>{
            message.innerText="Form submission in progress"
            setTimeout(()=>{
                message.innerText="Your form was submitted successfully!"
                setTimeout(()=>{
                    message.innerText="Please note: false information will lead to cancellation of admission. Reapplication will not be reconsidered!!!"
                    setTimeout(()=>{
                        window.location.href="index.html"
                    },6000)
                },5000)
                
                
            },3000)
        },500)
    }
   

})