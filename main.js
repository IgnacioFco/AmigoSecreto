let amigos = []

//let agregarNombres = document.querySelector(".input-name")
let agregarNombres = document.querySelector("#amigo");

let botonAgregar = document.querySelector(".button-add");

let listaAmigos = document.querySelector("#listaAmigos");



botonAgregar.addEventListener("click", function(){
    let nombre = agregarNombres.value;


    if(nombre === ""){
        alert("Por favor, inserte un nombre.")
        } else {
            amigos.push(nombre);
            mostrarAmigos();
        }

        agregarNombres.value = ""; 
    
})

function mostrarAmigos(){
    listaAmigos.innerHTML = "";


for(let i = 0; i < amigos.length; i++){
    listaAmigos.innerHTML += `<li>${amigos[i]}</li>`
}

}



function sortearAmigo(){

    if(amigos.length === 0){
        document.getElementById("resultado").innerHTML = "NO hay amigos para sortear";
                return;
    }


    let indiceAleatorio = Math.floor(Math.random()* amigos.length);

    let amigosElegido = amigos[indiceAleatorio];

    document.getElementById("resultado").innerHTML = `El amigo sorteado es ${amigosElegido}`;

}




/* function sorteo(){
    if(nombre === ""){
        alert("erro")
        } else {
            
        }
} */