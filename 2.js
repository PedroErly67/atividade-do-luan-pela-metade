const prompt = require("prompt-sync")();

function verif(i){
    i = Number(prompt("Qual sua idade nesse caraio?: "))

    if (i<18) {
        console.log("false")
    } else {
       console.log("true")
    }
} verif()
