export class cliente{

    constructor(ID_Cliente,Nombre,Apellido,Telefono,Direccion,Correo_Electronico,ID_Usuario){
        this.id = ID_Cliente;
        this.nombre = Nombre;
        this.apellido = Apellido;
        this.telefono = Telefono;
        this.direccion = Direccion;
        this.correoElectronico = Correo_Electronico;
        this.ID_Usuario = ID_Usuario;
    }

}

export default cliente;