function mostrarLiga(url){

    window.open(url, "_blank");

}

function random(max){

    let numero;

    numero = Math.random() * max;

    numero = parseInt(numero);

    return numero;
}

function guardarEquipos(){

    let equipo1 =
    document.getElementById("equipo1").value;

    let equipo2 =
    document.getElementById("equipo2").value;

    if(equipo1 == equipo2){

        alert("Elegí equipos diferentes");
    }

    else{

        localStorage.setItem(
            "equipo1",
            equipo1
        );

        localStorage.setItem(
            "equipo2",
            equipo2
        );

        window.location.href =
        "index3.html";
    }
}

if(document.getElementById("resultado")){

    let equipo1 =
    localStorage.getItem("equipo1");

    let equipo2 =
    localStorage.getItem("equipo2");

    let goles1 = random(5);

    let goles2 = random(5);

    let tiros1 = goles1 + random(10) + 1;

    let tiros2 = goles2 + random(10) + 1;

    let posesion1 = random(41) + 30;

    let posesion2 =
    100 - posesion1;

    document.getElementById("resultado").innerHTML =

    `
    <h2>

    ${equipo1} ${goles1}
    -
    ${goles2} ${equipo2}

    </h2>

    <p>
    Tiros ${equipo1}: ${tiros1}
    </p>

    <p>
    Tiros ${equipo2}: ${tiros2}
    </p>

    <p>
    Posesión ${equipo1}: ${posesion1}%
    </p>

    <p>
    Posesión ${equipo2}: ${posesion2}%
    </p>
    `;
}