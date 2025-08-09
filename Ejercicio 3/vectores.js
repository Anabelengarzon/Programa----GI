alert("El siguiente programa le pedira que ingrese 10 numeros y este le ordenara la lista en orden ascedente y decreciente");

listadenumeros = [];
listadenumeros = [];

listadenumeros[0] = parseInt(prompt('N°1: '));
listadenumeros[1] = parseInt(prompt('N°2: '));
listadenumeros[2] = parseInt(prompt('N°3: '));
listadenumeros[3] = parseInt(prompt('N°4: '));
listadenumeros[4] = parseInt(prompt('N°5: '));

listadenumeros[0] = parseInt(prompt('N°6: '));
listadenumeros[1] = parseInt(prompt('N°7: '));
listadenumeros[2] = parseInt(prompt('N°8: '));
listadenumeros[3] = parseInt(prompt('N°9: '));
listadenumeros[4] = parseInt(prompt('N°10: '));

listadenumeros = listadenumeros.concat(listadenumeros2);

listadenumeros.sort((a,b) => {
    if(a == b) {
        return 0;
    }
    if (a < b){
        return -1;
    }
    return 1;
})

console.log("lista completa ordenada ascedente: " + listadenumeros );
console.log("lista completa ordenada descendente: " + listadenumeros.reverse());