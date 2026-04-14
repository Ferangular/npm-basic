const proyecto = require('proyecto-2c-crono-npm');

// Usar la función de conversión
console.log('Conversión de segundos a formato reloj:');
console.log('100 segundos =', proyecto.convertirSgAFormatoReloj(100, 1, 1));
console.log('200 segundos =', proyecto.convertirSgAFormatoReloj(200, 1, 1));

// Usar el contador
console.log('\nIniciando contador de 0 a 3:');
const contador = new proyecto.Contador(3);
contador.start().subscribe(
    data => {
        console.log('Contador:', data);
        if (data === 'FINISH') {
            console.log('Contador finalizado');
        }
    }
);

// Usar el descontador
console.log('\nIniciando descontador de 3 a 0:');
const descontador = new proyecto.Descontador(3);
descontador.start().subscribe(
    data => {
        console.log('Descontador:', data);
        if (data === 'FINISH') {
            console.log('Descontador finalizado');
        }
    }
);
