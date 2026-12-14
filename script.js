const accordionHeaders = document.querySelectorAll(".accordion-header");

accordionHeaders.forEach((header) => {
    header.addEventListener("click", function(){
        const currentItem = header.parentElement;

        const currentContent = currentItem.querySelector(".accordion-content");

        const isCurrentlyActive = currentItem.classList.contains("active");

        accordionHeaders.forEach((otherHeader) => {
            const otherItem = otherHeader.parentElement;

            const otherContent = otherItem.querySelector(".accordion-content");

            if (otherItem !== currentItem && otherItem.classList.contains("active"))  {
                otherItem.classList.remove("active");
                otherContent.style.maxHeight = null;

            }

        })

        // open the current active clicked header

        if(isCurrentlyActive){
            currentItem.classList.remove("active");
            currentContent.style.maxHeight = null;
        }else{
            currentItem.classList.add("active");
            currentContent.style.maxHeight = currentContent.scrollHeight + "px";
        }
    })
})


// CAROUSEL SLIDES-IMAGES

// Find all of the slides and the carousel controls in HTML.
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".dots");

// keep track of which slide is currently visible
let currentSlide = 0;

// Create one clickable dot for every slide in the carousel
slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("dot");
    dot.type = "button";


    // when a dot is clicked, show the slide with the matching index
    dot.addEventListener("click", () => {
        showSlide(index);
    });

    dotsContainer.appendChild(dot);
});
 

// get the dots after creating them so we can update their active status 
const dots = document.querySelectorAll(".dot");

// show the choose slide and highlight its matching dot.
function showSlide(index) {
    // wrap around when moving past the first or last slide.
    currentSlide = (index + slides.length) % slides.length;

    // hide every slide and remove the active style from every dot.
    slides.forEach((slide) => slide.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    // display the selected slide and mark its dot as active.
    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

// start with the first slide selected and its dot highlighted.
showSlide(currentSlide);

// Automatically advance to the next slide every four seconds.
setInterval(() => {
    showSlide(currentSlide + 1);
}, 4000);