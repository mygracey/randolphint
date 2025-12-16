let nav=document.querySelector('.container__nav')

window.addEventListener('scroll',function(){
    if(this.window.scrollY>0){
        nav.classList.add('scroll-nav')
    }
    else{
        nav.classList.remove('scroll-nav')
    }
})

// overlay appearance code


let admissions=document.querySelector('.admissions')
let overlay=document.querySelector('.overlay')
let buttonClose=document.querySelector('.btn-close')


function onload(){
    setTimeout(()=>{
         overlay.style.display="block"
         admissions.classList.add('admissions-class')
    },5000)
}


buttonClose.addEventListener('click',function(){
    admissions.classList.remove('admissions-class')
    overlay.style.display="none"
})



// Hide and show notepad box code


let notepadButton=document.querySelector('.notepad')
let notepadOverlay=document.querySelector('.notepad-overlay')
let closeNotePad=document.querySelector('.btn-close-notepad')
let textarea=document.querySelector('textarea')
let buttonAddNote=document.querySelector('.btn-add-note')
let output=document.querySelector('.output')



notepadButton.addEventListener('click',function(){
    notepadOverlay.style.display="block"

})

closeNotePad.addEventListener('click',function(){
    notepadOverlay.style.display="none"
})

buttonAddNote.addEventListener('click',function(){
    let li=document.createElement('li')
    li.innerHTML=textarea.value;
    output.appendChild(li)

    textarea.value=""

    let buttonClearNote=document.querySelector('.btn-clear-note')

    buttonClearNote.addEventListener('click',function(){
        output.removeChild(li)
    })
})



// Container nav menu code for show and hide


let openMenuEl=document.querySelector('.open-menu')
let closeMenuEl=document.querySelector('.close-menu')
let navMenu=document.querySelector('.list')


openMenuEl.addEventListener('click',function(){
    navMenu.style.display="block"
    closeMenuEl.style.display="block"
    openMenuEl.style.display="none"
})

closeMenuEl.addEventListener('click',function(){
    navMenu.style.display="none"
    openMenuEl.style.display="block"
    closeMenuEl.style.display="none"
    
})