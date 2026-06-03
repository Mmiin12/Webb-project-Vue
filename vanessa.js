let skills = [
    99, // html
    95, // css
    70, // sassy
    95, // java
    30, // c++
    50, // c#
    30, // c
    80, // python
    99, // js
    20, // react
    100, // jquery
    70, // php
    80, // sql
    67, // nodejs
]


let WasInside = false;
let debounce = false;
let intervalID = undefined;

document.addEventListener("scroll", () => {
    let barContainer = document.getElementById("progress-bars");

    let scrollY = window.scrollY;
    let box = barContainer.getBoundingClientRect()

    let top = box.top + scrollY - box.height;
    let bottom = top + box.height;

    let avg = (top + bottom) / 2;
    top = avg - window.innerHeight / 2;
    bottom = avg + window.innerHeight + box.height;

    if(scrollY >= top && scrollY <= bottom) {
        if(!WasInside && !debounce) {
            debounce = true;
            WasInside = true;

            let progressBars = document.getElementsByClassName("progress-bar");
            
            for(let i = 0; i < progressBars.length; i++) {

                const animationProperties = [
                    { width: "0" },
                    { width:  skills[i]+"%"},
                ];
                  
                const options = {
                    duration: skills[i] * 10,
                    iterations: 1,
                };
                    
                progressBars[i].children[0].innerText = skills[i]+"%"

                let valueBar = progressBars[i].children[1];
                valueBar.animate(animationProperties, options)
                valueBar.style = "width:"+animationProperties[1].width;
            }

            debounce = false;
        }
    } else {
        if(WasInside) {
            WasInside = false;

            let progressBars = document.getElementsByClassName("progress-bar");
            for(let i = 0; i < progressBars.length; i++) {
                progressBars[i].children[0].innerText = skills[i]+"%"

                let valueBar = progressBars[i].children[1];
                valueBar.style = `width:0%;`;
            }
        }
    }
})

let object = await fetch("./../projekt/vanessa.json").then((response) => {
    return response.json();
})

let project_container = document.getElementById("projects")
for(let projekt of object.projekt) {
    let HMTLdiv = `
        <div class="project-item">
            <h3>${projekt.title}</h3>
            <h6>${projekt.customer}</h6>
            <p>${projekt.description}</p>
        </div>`
    
    project_container.innerHTML += HMTLdiv;
}