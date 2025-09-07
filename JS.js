
  const images = document.querySelectorAll('.skills img');
  let current = 0;

  function showNextImage() {
    // Oculta imagen actual
    images[current].classList.remove('active');
    images[current].style.opacity = 0;
    images[current].style.transform = 'rotateY(0deg)';

    // Cambia índice
    current = (current + 1) % images.length;

    // Muestra siguiente imagen con giro
    images[current].classList.add('active');
    images[current].style.transform = 'rotateY(360deg)';
    images[current].style.opacity = 1;
  }

  // Escucha clic solo en la imagen activa
  images.forEach(img => {
    img.addEventListener('click', () => {
      if (img.classList.contains('active')) {
        showNextImage();
      }
    });
  });




  document.addEventListener("DOMContentLoaded", function () {
    const intro = document.querySelector(".intro");

    const bgImages = [
      "port2.jpg",
      "portada5.jpg",
      "port6.jpg"
    ];

    let bgCurrent = 0;

    function changeBackground() {
      intro.style.backgroundImage = `url('${bgImages[bgCurrent]}')`;
      bgCurrent = (bgCurrent + 1) % bgImages.length;
    }

    changeBackground(); // Mostrar primera imagen
    setInterval(changeBackground, 5000); // Cambiar cada 5 segundos
  });


 /* esto es de los certificados*/

const slider = document.getElementById('slider');
const sliderImages = slider.querySelectorAll('img');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let currentIndex = 0;
const slideWidth = 620; // fijo
let autoplayInterval;

function updateSlider() {
  slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % sliderImages.length;
  updateSlider();
}

// Botones manuales
prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex === 0) ? sliderImages.length - 1 : currentIndex - 1;
  updateSlider();
});

nextBtn.addEventListener('click', () => {
  nextSlide();
});

// Autoplay cada 3 segundos si no está en hover
function startAutoplay() {
  autoplayInterval = setInterval(nextSlide, 3000);
}

function stopAutoplay() {
  clearInterval(autoplayInterval);
}

// Iniciar autoplay
startAutoplay();

// Pausar autoplay cuando el mouse está encima del slider
slider.addEventListener('mouseenter', stopAutoplay);
slider.addEventListener('mouseleave', startAutoplay);

// También se ajusta en resize
window.addEventListener('resize', updateSlider);
updateSlider();

//PROYECTO


  const skillImages = document.querySelectorAll('.skills img');

  skillImages.forEach(img => {
    img.addEventListener('mouseenter', () => {
      img.style.transform = 'rotateY(180deg)';
    });

    img.addEventListener('mouseleave', () => {
      img.style.transform = 'rotateY(0deg)';
    });
  });


// FILTRO
 
  const filterButtons = document.querySelectorAll(".filter-btn");
  const proyectos = document.querySelectorAll(".proyecto");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Quitar clase active de todos los botones
      filterButtons.forEach((b) => b.classList.remove("active"));
      // Activar el botón clicado
      btn.classList.add("active");

      const category = btn.getAttribute("data-category");

      proyectos.forEach((proyecto) => {
        if (category === "all" || proyecto.getAttribute("data-category") === category) {
          proyecto.style.display = "block";
        } else {
          proyecto.style.display = "none";
        }
      });
    });
  });

