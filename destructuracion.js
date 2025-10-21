let Deadpool = {
    nombre: 'Wade',
    apellido: 'Regeneración',
    poder: 'Regeneración',
    getNombre: function(){
        return `${this.nombre} ${this.apellido} - poder: ${this.poder}`;
    }
};
// 1. Invocar una funcion 
console.log(Deadpool.getNombre());
//2. obtener atributos uno por uno 
let nom = Deadpool.nombre;
let ape = Deadpool.apellido;
let pod = Deadpool.poder;

console.log(nom, ape, pod);
//3.reestructuración
let {primerNombre, apellido, poder} = Deadpool;

console.log(primerNombre, apellido, poder);
