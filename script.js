const accordions = document.querySelectorAll(".accordian");

accordions.forEach(accordions => {
    let icons = accordions.querySelector(".icon");
    let answer = accordions.querySelector(".answer");
    accordions.addEventListener("click" , function () {
        if (icons.classList.contains('active')){
            icons.classList.remove('active');
            answer.style.maxHeight = null;
        }else{
            icons.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    })

});