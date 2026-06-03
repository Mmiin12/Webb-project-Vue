let LEFT_ARROW = document.getElementById("slideshow-left")
let RIGHT_ARROW = document.getElementById("slideshow-right")
let SLIDESHOW = document.getElementById("slideshow-container")

let slideIndex = 0;
let debounce = false;

let max = 5;
if(window.innerWidth > 992) {
    max = 3;
}

window.addEventListener("resize", () => {
    max = 5;
    if(window.innerWidth > 992) {
        max = 3;
    }
    
    if(slideIndex > max) {
        slideIndex = max;
        SLIDESHOW.style = `translate: -${max * 100 / 6}% 0;`
    } 
})

const animation = (inc) => {
    let start = (slideIndex + inc) * 100 / 6;
    let end = slideIndex * 100 / 6

    let steps = 30;

    let i = 0;
    const intervalId = setInterval(() => {
        i += 1 / steps;
        if(i >= 1) {
            clearInterval(intervalId)
        }

        let angle = i * Math.PI
        let k = 1 - (Math.cos(angle) + 1) / 2
        let value = k * (end - start) + start

        SLIDESHOW.style = `translate: -${value}% 0;`
    }, 1)
}

LEFT_ARROW.addEventListener("click", () => {
    if(!debounce) {
        debounce = true

        if(slideIndex - 1 < 0) {
                debounce = false;
                return;
        }
        slideIndex -= 1;
        animation(1);

        debounce = false
    }
});

RIGHT_ARROW.addEventListener("click", () => {
    if(!debounce) {
        debounce = true;

        if(slideIndex + 1 > max) {
            debounce = false;
            return;
        }
        slideIndex += 1;
        animation(-1);

        debounce = false;
    }
});