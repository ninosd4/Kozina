let icon = document.getElementById('hamburger');
let links = document.getElementById('links');
let iconI = icon.querySelector('i');
let scrolltop = document.getElementById('scrolltop');

window.addEventListener('scroll', function(){
    if(window.scrollY > 200){
        scrolltop.style.display = 'block';
    }else{
        scrolltop.style.display = 'none';
    }
});

scrolltop.addEventListener('click', function(){
    window.scrollTo({
        top:0,
        behavior: 'smooth'
    })
});

icon.addEventListener('click', function () {
    links.classList.toggle('active');


    if(iconI.classList.contains('fa-bars')){
        iconI.classList.remove('fa-bars');
        iconI.classList.add('fa-xmark');
    }else{
        iconI.classList.remove('fa-xmark');
        iconI.classList.add('fa-bars');
    }
});

// عند تحميل الصفحة: حركة العنوان + زر
gsap.from("header h1", { y: -50, opacity: 0, duration: 1 });
gsap.from("header ul", { y: -50, opacity: 0, duration: 1.2 });
gsap.from("header #hamburger", { y: -50, opacity: 0, duration: 1 });
gsap.from(".con h2", { x: -200, opacity: 0, duration: 2.1 });
gsap.from(".con p", { y: -10, opacity: 0, duration: 1 });
gsap.from(".btn .btn1", { y: -60, opacity: 0, duration: 3 });
gsap.from(".btn .btn2", { y: -30, opacity: 0, duration: 3.1 });
gsap.to(".nam", {
    y: -15,          // يتحرك للأعلى
    duration: 1,     // وقت الحركة
    yoyo: true,      // يرجع للخلف
    repeat: -1,      // يكرر بلا نهاية
    ease: "power1.inOut"
});
gsap.from(".img img", { x: -50, opacity: 0, duration: 2.1 });
gsap.from("header button", { y: -50, opacity: 0, duration: 1, delay: 0.3 });


// about

gsap.to(".imr", {
    y: -15,          // يتحرك للأعلى
    duration: 1,     // وقت الحركة
    yoyo: true,      // يرجع للخلف
    repeat: -1,      // يكرر بلا نهاية
    ease: "power1.inOut"
});


