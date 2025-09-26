const slides = document.querySelectorAll('.anh-header img');
let index = 0;

function showSlide(i) {
 
  for (let n = 0; n < slides.length; n++) {
    slides[n].classNameList.remove('active');
  }
  
 
  slides[i].classNameList.add('active');
}

function nextSlide() {
  index = (index + 1) % slides.length; 
  showSlide(index);
}

showSlide(0); 

setInterval(nextSlide, 3000); 
