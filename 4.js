const prompt = require("prompt-sync")();

let i = prompt("Escolha:\n Digite 1 para receber um oi\n Digite 2 para saber o dia de hoje \n Digite 3 para receber um tchau\n: ")

switch (i) {
    case  "1": 
    console.log("oi");
    break;

    case "2":
        console.log("É 6/7 É SIX SEVEEEEEEEEEEEEEN");
        break;

    case "3":
        console.log("tchau");
        break;
}