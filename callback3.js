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
    if (id === 20){
        //En el caso de error solo se invoca al callback
        //Con el mensaje de error
        callback(`El usuario con id ${id} no existe`)
    }else {
        //El primer parametro del callback es el error
        //si todo va bien, se indica un null
        callback(null, usuario);
    }
};

//utilizar la funcion
getUsuarioById(10, (err, usuario) => {
    if (err){
        return console.log(err);
    }
    console.log(usuario);
});