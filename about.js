let nav=document.querySelector('.container__nav')

window.addEventListener('scroll',function(){
    if(this.window.scrollY>0){
        nav.classList.add('scroll-nav')
    }
    else{
        nav.classList.remove('scroll-nav')
    }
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