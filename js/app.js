const contenido = document.getElementById("contenidoDinamico");

window.onload = () => {

mostrarBienvenida();

};

document
.getElementById("btnBienvenida")
.addEventListener("click", mostrarBienvenida);

document
.getElementById("btnPerfil")
.addEventListener("click", mostrarPerfil);

function mostrarBienvenida(){

contenido.innerHTML = `

<div class="bienvenida">

<h2>Inauguración Mundial 2026</h2>

<div class="carousel">

<div class="slides">

<div class="slide">
<img src="img/mundial1.jpg">
</div>

<div class="slide">
<img src="img/mundial2.png">
</div>

<div class="slide">
<img src="img/mundial3.png">
</div>

<div class="slide">
<img src="img/mundial4.png">
</div>

<div class="slide">
<img src="img/mundial5.png">
</div>

</div>

<button class="prev">❮</button>
<button class="next">❯</button>

</div>

<div class="indicators">
<span class="dot active"></span>
<span class="dot"></span>
<span class="dot"></span>
<span class="dot"></span>
<span class="dot"></span>
</div>

</div>

`;

iniciarCarrusel();

}

function mostrarPerfil(){

contenido.innerHTML = `

<div class="perfil">

<h2>Perfil de Brayan</h2>

<div class="letra-j">

${crearJ()}

</div>

</div>

`;

}

function iniciarCarrusel(){

const slides = document.querySelector(".slides");
const dots = document.querySelectorAll(".dot");

let index = 0;

function actualizar(){

slides.style.transform =
`translateX(-${index * 100}%)`;

dots.forEach(dot =>
dot.classList.remove("active"));

dots[index].classList.add("active");

}

document.querySelector(".next")
.addEventListener("click",()=>{

index++;

if(index > 4){
index = 0;
}

actualizar();

});

document.querySelector(".prev")
.addEventListener("click",()=>{

index--;

if(index < 0){
index = 4;
}

actualizar();

});

dots.forEach((dot,i)=>{

dot.addEventListener("click",()=>{

index = i;
actualizar();

});

});

setInterval(()=>{

index++;

if(index > 4){
index = 0;
}

actualizar();

},4000);

}

function crearJ(){

    let html = "";

    const posiciones = [

        // Barra izquierda
        0,7,14,21,28,35,42,

        // Parte superior
        1,2,3,4,5,

        // Parte media
        22,23,24,25,

        // Parte inferior
        43,44,45,46,47,

        // Curvas derechas superiores
        6,13,20,

        // Curvas derechas inferiores
        26,34,41

    ];

    for(let i=0; i<49; i++){

        html += `
        <div class="celda ${
            posiciones.includes(i)
            ? "activa"
            : ""
        }"></div>
        `;

    }

    return html;

}