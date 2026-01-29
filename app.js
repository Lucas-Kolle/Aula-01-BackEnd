//comentário em linha 

/*
comentário 
           em
              blocos
*/ 

//imprime no terminal um conteúdo
console.log("Testando print do console")

//Permite criar uma variavel
var nome = "Lucas Kolle"

console.log(nome)

//formas diferentes de concatenar variaveis e textos
console.log("O nome do usuário é: " + nome) //utilizando o "+"
console.log(`O nome do usuário é: ${nome}`) //utilizando a "` $ {}"(crase, cifrão e chaves)

//importando uma biblioteca para captar entrada de dados via as terminal
var readline = require("readline")

//criando no teminal uma entrada e saída de dados 
var entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//Função para retornar um nome digitado no terminal

    /*o método "question" após digitação chama a sua função "CALL BACK" para 
    entregar o que foi entregado no terminal, através do argumento "nomeUsuario"*/
entradaDeDados.question("Favor digitar o seu nome: ", function(nomeUsuario){
    console.log("O nome do usuário é: " + nomeUsuario)

    //Entrada de dados para o e-mail
    entradaDeDados.question("favor digitar o seu e-mail:", function(emailUsuario){
        console.log(`o e-mail informado é: ${emailUsuario}`)
    } )
})