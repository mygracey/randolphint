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

