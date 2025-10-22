// DEfinir la funcion de busqueda
let getUsuarioById = (id, callback) =>{
    //Suponer que realiza una busqueda en base de datos
    let usuario = {
        // tambien se puede poner id: id, pero si es similar se puede resumir solo con "id"
        id,
        nombre: "Stiven"
    };
    //CUando se termina la busqueda se retorna
    //el resultado. un objeto "usuario"
    callback(usuario);
};

//utilizar la funcion
getUsuarioById(10, (usuario) => {
    console.log(usuario);
});