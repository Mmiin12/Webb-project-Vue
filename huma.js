let object = await fetch("./../projekt/huma.json").then((response) => {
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