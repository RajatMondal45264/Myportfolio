const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');

navToggle.addEventListener("click",()=>{
    navMenu.classList.toggle('show-menu');
    navToggle.classList.toggle('animate-toggle');
});

// ======================================= STYLE SWITCHER ================================

const styleSwitcher = document.getElementById('style-switcher');
const switchToggle = document.getElementById('switcher-toggle');
const switchClose = document.getElementById('switcher-close');


switchToggle.addEventListener("click",()=>{
    styleSwitcher.classList.add('show-switcher');

});

switchClose.addEventListener("click",()=>{
    styleSwitcher.classList.remove('show-switcher');
});

const colors = document.querySelectorAll('.style-switcher-color');

colors.forEach((color)=>{
    color.onclick = ()=>{
        const activeColor = color.style.getPropertyValue('--hue');
        console.log(activeColor);

        colors.forEach((c)=>{
            c.classList.remove('active-color');
        });
        color.classList.add('active-color');

        document.documentElement.style.setProperty('--hue',activeColor);
    }
});

let currentTheme = 'light';
document.body.className = currentTheme;

document.querySelectorAll('input[name= "body-theme"]').forEach((input)=>{
    input.addEventListener("change",()=>{
        currentTheme = input.value;
        document.body.className = currentTheme;   
    })
});

var servicesSwiper = new Swiper(".services-swiper", {
    spaceBetween:40,
    pagination: {
        el: ".swiper-pagination",
        clickable:true,
      },
      breakpoints: {
        780: {
          slidesPerView: 2,
        },
        1208: {
          slidesPerView: 3,
        },
      },
});

var mixer = mixitup('.work-conatiner', {
    selectors: {
        target: '.mix'
    },
    animation: {
        duration: 300
    }
});

const linkwork = document.querySelectorAll('.work-item');

function activeWork(){
    linkwork.forEach((a)=>{
        a.classList.remove('active-work');
    });
    this.classList.add('active-work');
}

linkwork.forEach((a) => a.addEventListener('click', activeWork));


//======================================== RESUME ==============================

const decoration = document.querySelectorAll(".resume-item");

decoration.forEach((item)=>{
    const header = item.querySelector(".resume-header");
    const content = item.querySelector(".resume-content");
    const icon = item.querySelector(".resume-icon i");

    header.addEventListener("click",()=>{
        const isOpen = item.classList.toggle("decoration-open");

        content.style.height = isOpen ? content.scrollHeight + 'px' : '0';
        icon.className = isOpen ? 'ri-subtract-line' : 'ri-add-line';

        decoration.forEach((otherItem) =>{
            if(otherItem !== item && otherItem.classList.contains('decoration-open')){
                otherItem.querySelector(".resume-content").style.height = '0';
                otherItem.querySelector("resume-icon i").classList = "ri-add-line";
                otherItem.classList.remove('decoration-open');
            }
        });
    });
});

//======================================== EMAILJS==================================
const contactForm = document.getElementById("conatct-form");
const conatctName = document.getElementById("conatct-name");
const contactEmail= document.getElementById("conatct-email");
const contactSubject = document.getElementById("conatct-subject");
const contactMessage = document.getElementById("conatct-message");
const message =  document.getElementById("message");

const sendEmail = (e) =>{
    e.preventDefault();
    console.log("warning");

    if(conatctName.value === '' || contactEmail.value === '' || contactSubject.value === '' || contactSubject.value === ''){
        message.classList.add("color-red");
        message.textContent = "Write All the inputs field";

        setTimeout(()=>{
            message.textContent = '';
        },3000);
        console.log("warning");
    }
    else
    {
        emailjs.sendForm('service_pjsluus', 'template_ja599hh', 'conatct-form','ozStAL9EANXN60D9H').then(
        () => {
            message.classList.add("color-first");
            message.textContent = "Message Sent ✅";
            console.log("warning");
            setTimeout(() =>{
                message.textContent = '';
            },5000);
            console.log("warning");
        },
        (error) => {
            alert("OPPs! SOMETHING WENT WRONG...",error);
        }
        );
    }
    conatctName.value = '';
    contactEmail.value = '';
    contactMessage.value = '';
    contactSubject.value = '';
};

contactForm.addEventListener("submit",sendEmail);

