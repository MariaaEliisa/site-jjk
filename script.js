function adicionarCarrinho(nome) {
  if (!nome) nome = "Produto";
  alert("Obrigado pelo interesse!\n" + nome + " foi salvo no seu carrinho.");
}

// carrossel
let currentSlide = 0;
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");
let slideInterval = setInterval(nextSlide, 5000); // cada 5s

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
  currentSlide = index;
}

function nextSlide() {
  let nextIndex = (currentSlide + 1) % slides.length;
  showSlide(nextIndex);
}


