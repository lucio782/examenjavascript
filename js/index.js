function insertar(){
let nombre= prompt("ingrese su nombre");
let juego= prompt("ingrese su juego favorito");

document.getElementById("nombre").innerText= nombre;
document.getElementById("juego").innerText= juego;
}
function cambiarRojo(){
    let section = document.getElementById("contenido").style
    section.backgroundColor= "red"};
function cambiarAzul(){
    let section = document.getElementById("contenido").style
    section.backgroundColor="blue"};
function cambiarVerde(){
    let section = document.getElementById("contenido").style
    section.backgroundColor="green";}

