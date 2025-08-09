const readline = requiere('readline');
const rl = readline.createInterface({
    imput: Process.stdin,
    output: process.stdout
});

const personas = [];

function agregarPersona() {
    if (personas.length >= 6) {
        console.log("Se ha alcanzado el limite de personas.");
        mostrarMenu();
        return;
    }

    rl.question("Ingrese el nombre: ", (nombre) => {
        rl.question("Ingrese el numero de identificacion (cedula): ", (cedula) =>{
            rl.question("Ingrese la fecha de nacimiento: ", (fechaNacimiento) => {
                rl.question("Ingrese el correo electronico: ", (correo) => {
                    rl.question("Ingrese la cuidad de residencias: ", (cuidadResidencia) => {
                        rl.question("Ingrese la cuidad de origen: ", (cuidadOrigen) => {

                            const persona = {
                                nombre,
                                cedula,
                                fechaNacimiento,
                                correo,
                                cuidadResidencia,
                                cuidadOrigen,
                                cancionesFavoritas: []
                            };
                            agregarCanciones(persona);
                        });

                    });
                });
            });
        });
    });
}

function agregarCanciones(persona) {
    console.log('Agregando canciones favoritas para ${persona.nombre}');
    mostrarMenu();
    return;
}

const persona = personas[posicion];
console.log("Informacion de la persona:");
console.log('Nombre: &{persona.nombre}');
console.log('Cedula: &{persona.cedula}');
console.log('Fecha de Nacimiento: ${persona.fechaNacimiento}');
console.log('Correo Electronico: $persona.correo}');
console.log('Cuidad de Residencia: ${persona.cuidadResidencia}');
console.log('Cuidad de Origen: ${persona.cuidadOrigen}');
console.log("Canciones Favoritas:");
for (let i = 0; i < persona.cancionesFavoritas.length; i++) {
    const cancion = persona.cancionesFavoritas[i];
    console.log('Cancion ${i + 1}:');
    console.log('Artista: ${cancion.artista}');
    console.log('Titulo: ${cancion.titulo}');
}

    mostrarMenu();
    

function mostrarMenu() {
    console.log("\nmenu:");
    console.log("a. Agregar una persona");
    console.log("b. Mostrar la informacion personal de una persona por posicion");
    console.log("x. Salir");

    rl.question("Seleccione una opcion: ", (opcion) => {
        switch (opcion.toLowercase()) {
            case 'a':
                agregarPersona();
                break;
            case 'b':
                rl.question("ingrese la posicion de la persona: ", (posicion) =>{
                    
                    mostrarPersona(parseInt(posicion));
                });
                break;
            case 'X':
                rl.close();
                break;
            default:
                console.log("opcion invalida.");
                mostrarMenu();
                break;
        }
    });

}

mostrarMenu();
