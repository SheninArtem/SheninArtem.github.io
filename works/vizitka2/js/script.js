arrows = document.querySelectorAll('.arrow')
descrs = document.querySelectorAll('.footer__descr')
burger = document.querySelector('.header__burger')
menu = document.querySelector('.header__nav')
body = document.querySelector('body')

arrows.forEach(function(arrow) {
    arrow.addEventListener('click', () => {
            descrs.forEach(function(descr) {
                if(descr.classList.contains('none')) {
                    descr.classList.remove('none')
                } else {
                    descr.classList.add('none')
                }
            })
        })
});

burger.addEventListener('click', () => {
    menu.classList.toggle('open')
    body.classList.toggle('overflow')
})
