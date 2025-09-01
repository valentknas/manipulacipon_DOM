// manipulacion de estilos de un elemento unico

const cambio = document.getElementById('estilo-unico');
cambio.style.backgroundColor = 'lightblue';
cambio.style.color ='blue';
cambio.style.textAlign ='center';




// cambiar estilos a elementos multiples teniendo en cuenta el contenedor padre
const cajasEstilo = document.querySelectorAll('#estilos .caja');
cajasEstilo.forEach((cajasEstilo, index) =>{
cajasEstilo.style.border = '2px solid blue';


});

cambio.classList.add('active');

// manipulacion de clases 

