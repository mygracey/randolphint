let nav=document.querySelector('.container__nav')

window.addEventListener('scroll',function(){
    if(this.window.scrollY>0){
        nav.classList.add('scroll-nav')
    }
    else{
        nav.classList.remove('scroll-nav')
    }
})