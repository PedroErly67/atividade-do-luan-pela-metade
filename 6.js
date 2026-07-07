const prompt = require("prompt-sync")();

do{
    let i = Number(prompt("digite :\n1 - somar dois numeros\n2 - verificar se é par ou impar\n0 - Sair\n:"))
    switch (i){
        case 1:
            let n1 = Number(prompt("Um número: "))
            let n2 = Number(prompt("outro: "))
            console.log(n1+n2);
            break;

            case 2:
                let n = Number(prompt("um numero: "))
                if (n % 2 === 0){
                    console.log("é par")
                } else {
                    console.log("é impar")
                };
                break;

                case 0: 
                console.log("Saindo...");
                break;
                
    }
} while (i!=0)