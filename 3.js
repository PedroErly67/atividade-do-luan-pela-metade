const prompt = require("prompt-sync")();

function conta(n1,n2,i){
    n1 = Number(prompt("um numero: "))
    n2 = Number(prompt("outro: "))
    i = prompt("Escolha + se quer adição, - para subtração, * para multiplicar, e / para divisão: ")

    if(i=== "+"){
        console.log(n1+n2)
    } else if (i=== "-"){
        console.log(n1-n2)
    } else if (i=== "*"){
        console.log(n1*n2)
    } else if (i=== "/"){
        console.log(n1/n2)
    }else{
        console.log("imbecil, escolhe direito, é os caractere ali meo")
    }
} conta()