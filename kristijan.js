let object = await fetch("./../projekt/kristijan.json").then((response) => {
    return response.json();
})

let project_container = document.querySelector(".cards");

    for (let projekt of object.projekt) {
        let HTMLdiv = `
            <div class="projekt">
                <h2>${projekt.titel}</h2>
                <p>${projekt.kund}</p>
                <p>${projekt.foretag}</p>
                <p>${projekt.beskrivning}</p>
            </div>`;

        project_container.innerHTML += HTMLdiv;
}



const containerHTML = document.querySelector('.ifylldHTML');
const containerCSS = document.querySelector('.ifylldCSS');
const containerJAVASCRIPT = document.querySelector('.ifylldJAVAS');
const containerHTMLSQL = document.querySelector('.ifylldSQL');
const containerJAVA = document.querySelector('.ifylldJAVA');

containerHTML.addEventListener('mouseenter', bytStil);
containerCSS.addEventListener('mouseenter', bytStil);
containerJAVASCRIPT.addEventListener('mouseenter', bytStil);
containerHTMLSQL.addEventListener('mouseenter', bytStil);
containerJAVA.addEventListener('mouseenter', bytStil);

containerHTML.addEventListener('mouseleave', vanligStil);
containerCSS.addEventListener('mouseleave', vanligStil);
containerJAVASCRIPT.addEventListener('mouseleave', vanligStil);
containerHTMLSQL.addEventListener('mouseleave', vanligStil);
containerJAVA.addEventListener('mouseleave', vanligStil);

function bytStil(ev) {
  ev.currentTarget.style.backgroundColor = "lightgreen";
}

function vanligStil(ev) {
    ev.currentTarget.style.backgroundColor = " rgb(144, 167, 209)";
  }