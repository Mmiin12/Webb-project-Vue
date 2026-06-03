async function loadProjects() {
    let response = await fetch("./../projekt/mona.json");
    let object = await response.json();

    let project_container = document.querySelector(".cards");

    for (let projekt of object.projekt) {
        let HTMLdiv = `
            <div class="projekt">
                <h2>${projekt.titel}</h2>
                <p>${projekt.kund}</p>
                <p>${projekt.beskrivning}</p>
            </div>`;

        project_container.innerHTML += HTMLdiv;
    }
}

loadProjects();