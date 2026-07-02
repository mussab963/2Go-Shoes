let lang_image = document.getElementById("lang_image");
let lang_name = document.getElementById("lang_name");
let lang_desc = document.getElementById("lang_desc");

var i = 0;
setInterval(() => {
  var images = [
    "images/logoof-nike.png",
    "images/puma-logo.png",
    "images/fila-logo.png",
    "images/reebok-logo.png",
    "images/logoof-vans.png",
  ];
  var names = ["Nike", "Puma", "Fila", "Reebok", "Vans"];
  var descs = [
    "is the world's largest supplier of athletic shoes and apparel and a major manufacturer of sports equipment, with revenue in excess of US$46 billion in its fiscal year 2022.",
    " casual footwear, apparel, and accessories, headquartered in Herzogenaurach, Bavaria, Germany. Puma is the third largest sportswear manufacturer in the world.",
    "Fila gained global attention for its instantly recognisable tennis apparel in the 1970s, and has since expanded their design portfolio to include sporting apparel across a wide range of codes including golf, training, running and compression wear.",
    " designer, marketer and distributor of fitness and lifestyle footwear, apparel and equipment. An American-inspired global brand, Reebok is a pioneer in the sporting goods industry with a rich and storied fitness heritage.",
    "Till today, Vans is recognized as one of the best brands when it comes to skate shoes. Their shoes have become legends in their own right and numerous collaborations with the likes of WTAPS and Blends have been done in the past that's sealed their place in the Hall of Fame for Sneakers.",
  ];
  switch (i) {
    case 0:
      lang_image.src = images[i];
      lang_name.textContent = names[i];
      lang_desc.textContent = descs[i];
      break;
    case 1:
      lang_image.src = images[i];
      lang_name.textContent = names[i];
      lang_desc.textContent = descs[i];
      break;
    case 2:
      lang_image.src = images[i];
      lang_name.textContent = names[i];
      lang_desc.textContent = descs[i];
      break;
    case 3:
      lang_image.src = images[i];
      lang_name.textContent = names[i];
      lang_desc.textContent = descs[i];
      break;
    case 4:
      lang_image.src = images[i];
      lang_name.textContent = names[i];
      lang_desc.textContent = descs[i];
      break;
    default:
      i = -1;
      break;
  }
  i++;
}, 4000);

new Swiper(".card-wrapper", {
  loop: true,
  spaceBetween: 35,
  // pagination bullets
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },
  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
const menu = document.querySelector(".menu-icon");
const sidebar = document.querySelector(".sidebar");
const close = document.querySelector(".close-btn");
const overlay = document.querySelector(".overlay");

menu.onclick = () => {
  sidebar.classList.add("active");
  overlay.classList.add("active");
};

close.onclick = () => {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
};

overlay.onclick = () => {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
};
