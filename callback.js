//Definicion de callback: Una funcion que se envia como parametro
//a otra funcion y se ejecuta cuando la primera funcion termina de hacer lo que debe, invoca al callback
setTimeout(function(){
    console.log("Hola");
}, 2000);
/*
let saluda = () => comsole.log("HOla");
setTimeout(saluda, 2000);*/