let images = ["../SlideShow/1.jpg", "../SlideShow/2.jpg", "../SlideShow/3.jpg", "../SlideShow/4.jpg"];
let index = 0;
let slideInterval = null;

const photo = document.getElementById("photo");

function next() {
    index++;
    if (index >= images.length) {
        index = 0; // Loop back to start
    }
    photo.src = images[index];
}

function prev() {
    index--;
    if (index < 0) {
        index = images.length - 1; // Loop to end
    }
    photo.src = images[index];
}

function startSlide() {
    if (slideInterval === null) {
        slideInterval = setInterval(next, 2000);
        console.log("Slideshow started");
    }
}

function stopSlide() {
    clearInterval(slideInterval);
    slideInterval = null;
    console.log("Slideshow stopped");
}