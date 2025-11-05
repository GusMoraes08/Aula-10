function exWhile() {
    var resposta = prompt("Qual é a sua reposta?");
    while (resposta === "Feliz Natal!") {
        contador++
        //...
    }
    
    var contador = 0;
    while (contador <= 5) {
        contador++
        //...
    }
}

function exFor() {
    for (var contador = 0; contador <= 5; contador++) {
        //...
    }


    ////////////////////////////////////////////////////////////////////////////////////////
    var valorInicial = 5;
    var valorFinal = 0;
    for (var contador = valorInicial; contador <= valorFinal; contador--) {
        //...
    }
}