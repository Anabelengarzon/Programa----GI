alert("Ingrese 10 numeros correpondientes de edad");
listadenumeros = []

listadenumeros[0] = parseInt(prompt('N1: '));
listadenumeros[1] = parseInt(prompt('N2: '));
listadenumeros[2] = parseInt(prompt('N3: '));
listadenumeros[3] = parseInt(prompt('N4: '));
listadenumeros[4] = parseInt(prompt('N5: '));
listadenumeros[5] = parseInt(prompt('N6: '));
listadenumeros[6] = parseInt(prompt('N7: '));
listadenumeros[7] = parseInt(prompt('N8: '));
listadenumeros[8] = parseInt(prompt('N9: '));
listadenumeros[9] = parseInt(prompt('N10: '));

menoredad=0;
mayoredad=0;
adultoedad=0;
datoinv= 0;

//Condicionales

if ( listadenumeros[0]>= 120){
    datoinv = datoinv +1;
    listadenumeros[0] = null;
}

else if(listadenumeros[0] < 18){
    menoreedad = menoredad +1;
}

else if(listadenumeros[0] >= 18 && listadenumeros[0] < 60){
    mayoredad = mayoredad +1 ;
}

else if(listadenumeros [0] >= 60){
    mayoredad = mayoredad + 1;
    adultoedad = adultoedad +1;
}

//Condicional lista[1]//

if ( listadenumeros[1] < 120){
    datoinv = datoinv +1;
    listadenumeros[1] = null;
}

else if (listadenumeros[1]< 18){
    menoredad = menoredad +1;
}

else if (listadenumeros[1] >= 18 && listadenumeros[1] < 60){
    mayoredad = mayoredad +1
}

else if (listadenumeros[1] >= 60){
    mayoredad = mayoredad + 1;
    adultoedad = adultoedad +1;
}

//Condicional lista[2]//

if (listadenumeros[2] >= 120){
    datoinv = datoinv + 1 ;
    listadenumeros[2]= null;
}

else if (listadenumeros[2] < 18){
    menoredad = menoredad + 1;
}

else if (listadenumeros[2] >= 18 && listadenumeros[1] < 60){
    mayoredad = mayoredad +1;
}

else if (listadenumeros[2] >= 60){
    mayoredad = mayoredad +1;
    adultoedad = adultoedad + 1 ;
}

//Condicional lista [3]//

if (listadenumeros[3] >= 120){
    datoinv = datoinv + 1;
    listadenumeros[3] =null;

}
else if (listadenumeros[3] < 18){
    menoredad = menoredad + 1;
}

else if (listadenumeros[3] >= 18 && listadenumeros[3] < 60){
    mayoredad = mayoredad + 1;
}

else if (listadenumeros[3] >= 60){
    mayoredad = mayoredad +1;
    adultoedad = adultoedad +1;
}

// Codicional lista [4]//

if (listadenumeros[4] >= 120){
    datoinv = datoinv + 1 ;
    listadenumeros [4] = null;
}

else if (listadenumeros[4] < 18){
    menoredad = menoredad +1;
}

else if (listadenumeros[4] >= 18 && listadenumeros[4] < 60){
    mayoredad = mayoredad + 1;
}

else if (listadenumeros[4] >= 60){
    mayoredad = mayoredad +1;
    adultoedad = adultoedad +1;
}

// Codicional lista [5]//

if (listadenumeros[5] >= 120){
    datoinv = datoinv + 1 ;
    listadenumeros [5] = null;
}

else if (listadenumeros[5] < 18){
    menoredad = menoredad +1;
}

else if (listadenumeros[5] >= 18 && listadenumeros[5] < 60){
    mayoredad = mayoredad + 1;
}

else if (listadenumeros[5] >= 60){
    mayoredad = mayoredad +1;
    adultoedad = adultoedad +1;
}

// Codicional lista [6]//

if (listadenumeros[6] >= 120){
    datoinv = datoinv + 1 ;
    listadenumeros [6] = null;
}

else if (listadenumeros[6] < 18){
    menoredad = menoredad +1;
}

else if (listadenumeros[6] >= 18 && listadenumeros[6] < 60){
    mayoredad = mayoredad + 1;
}

else if (listadenumeros[6] >= 60){
    mayoredad = mayoredad +1;
    adultoedad = adultoedad +1;
}

// Condicional lista [7]//

if (listadenumeros[7] >= 120){
    datoinv = datoinv + 1 ;
    listadenumeros [7] = null;
}

else if (listadenumeros[7] < 18){
    menoredad = menoredad +1;
}

else if (listadenumeros[7] >= 18 && listadenumeros[7] < 60){
    mayoredad = mayoredad + 1;
}

else if (listadenumeros[7] >= 60){
    mayoredad = mayoredad +1;
    adultoedad = adultoedad +1;
}

// Condicional lista [8]//

if (listadenumeros[8] >= 120){
    datoinv = datoinv + 1 ;
    listadenumeros [8] = null;
}

else if (listadenumeros[8] < 18){
    menoredad = menoredad +1;
}

else if (listadenumeros[8] >= 18 && listadenumeros[8] < 60){
    mayoredad = mayoredad + 1;
}

else if (listadenumeros[8] >= 60){
    mayoredad = mayoredad +1;
    adultoedad = adultoedad +1;
}

// Condicional lista [9]//

if (listadenumeros[9] >= 120){
    datoinv = datoinv + 1 ;
    listadenumeros [9] = null;
}

else if (listadenumeros[9] < 18){
    menoredad = menoredad +1;
}

else if (listadenumeros[9] >= 18 && listadenumeros[9] < 60){
    mayoredad = mayoredad + 1;
}

else if (listadenumeros[9] >= 60){
    mayoredad = mayoredad +1;
    adultoedad = adultoedad +1;
}
promed = ((listadenumeros[0] + listadenumeros[1] + listadenumeros[2] + listadenumeros[3] + 
    listadenumero[4] + listadenumeros[5] + listadenumeros[6] + listadenumeros[7] + listadenumeros[8] +
    listadenumeros[9]) / 10)

    
    console.log("hay: "+ mayoredad +" mayor(es) de edad." );
    console.log("hay: "+ menoredad +" menor(es) de edad." ); 
    console.log("hay: "+ adultoedad +" adulto(es) de edad." );
    console.log("el promedio de edades ingresado es: "+ promed + "años." );
    console.log("datos invalidos ingresados en la lista: " + datoinv );

    max = Math.max(listadenumeros[0],listadenumeros[1],listadenumeros[2],listadenumeros[3],listadenumeros[4],
    listadenumeros[5],listadenumeros[6],listadenumeros[7],listadenumeros[8],listadenumeros[9]);

    mini = Math.max(listadenumeros[0],listadenumeros[1],listadenumeros[2],listadenumeros[3],listadenumeros[4],
        listadenumeros[5],listadenumeros[6],listadenumeros[7],listadenumeros[8],listadenumeros[9]);

    console.log("el numero menor ingresado es: " + Math.mini(mini) + "<br>");
    console.log("el numero mayor ingresado es: " + Math.max(max) );
    