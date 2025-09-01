// cambiar contenidos a elementos unicos

const cajaUnica = document.getElementById('caja-unica');
const titulo = document.getElementById('titulo2');



cajaUnica.innerText = "Cambio el #1 con innerText";
cajaUnica.innerHTML = "cambio el #2 con innerHTML";
cajaUnica.textContent = "cambio el #3 con textContent";
titulo.innerText = "Manipulacion de estilos css y clases";

// cambiar Contenidos a elementos multiples


const cajas = document.querySelectorAll('.caja-contenidos');
cajas.forEach((caja, index) =>{
caja.textContent = 'Caja multiple numero' + index;
caja.style.color = 'red';
caja.style.fontSize = '20px';
caja.style.textAlign = 'right';
});



