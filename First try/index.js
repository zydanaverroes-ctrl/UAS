let homenu= document.querySelector('#nav ul li a[href="#home"]');
homesection= document.getElementById('home');

let aboutmenu = document.querySelector('#nav ul li a[href="#About"]');
aboutsection= document.getElementById('About');

 let menu = document.querySelector('#nav ul li a[href="#menu"]');
menusection= document.getElementById('menu');

 let contactmenu = document.querySelector('#nav ul li a[href="#contact"]');
contactsection= document.getElementById('contact');
function homeScroll(event) {
  event.preventDefault();
  homesection.scrollIntoView({ behavior: "smooth" });
}
function aboutScroll(event) {
  event.preventDefault();
  aboutsection.scrollIntoView({ behavior: "smooth" });
}
function menuScroll(event) {
  event.preventDefault();
  menusection.scrollIntoView({ behavior: "smooth" });
}
function contactScroll(event) {
  event.preventDefault();
  contactsection.scrollIntoView({ behavior: "smooth" });
}

homenu.onclick = homeScroll;
aboutmenu.onclick = aboutScroll;
menu.onclick = menuScroll;
contactmenu.onclick = contactScroll;

//  Cursor
const cursorIn = document.querySelector('.cursor-in');
document.addEventListener('mousemove', (e) => {
  
  cursorIn.style.left = e.clientX + 'px';
  cursorIn.style.top = e.clientY + 'px';
});

document.addEventListener('click', () => {
  cursorIn.classList.add('click');
});
setTimeout(() => {
  cursorIn.classList.remove('click');
}, 500);
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("preloader").style.display = "none";
  }, 3000); 
});

const menuBtn = document.getElementById("menuBtn");
const menuIcon = document.getElementById("menuIcon");
const menuList = document.getElementById("menuList");

menuBtn.addEventListener("click", () => {
  
  if (menuList.classList.contains("opacity-0")) {
    
    menuList.classList.remove("opacity-0", "top-[-400px]");
    menuList.classList.add("opacity-100", "top-[70px]");

    menuIcon.classList.remove("fa-bars");
    menuIcon.classList.add("fa-xmark");

  } else {
    
    menuList.classList.remove("opacity-100", "top-[70px]");
    menuList.classList.add("opacity-0", "top-[-400px]");

    menuIcon.classList.remove("fa-xmark");
    menuIcon.classList.add("fa-bars");
  }

});

const toTopBtn = document.getElementById("toTopBtn");

// Tampilkan tombol saat scroll > 200px
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("toTopBtn");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      btn.classList.remove("hidden");
      btn.classList.add("flex");
    } else {
      btn.classList.add("hidden");
      btn.classList.remove("flex");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});