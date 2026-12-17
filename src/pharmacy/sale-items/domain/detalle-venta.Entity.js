
export class detalleventa{
    constructor(Iddetalle,idVenta,idmedicamento,cantidad,precioUnitario,subtotal){

        this.Iddetalle = Iddetalle;
        this.idVenta = idVenta;
        this.idmedicamento = idmedicamento;
        this.cantidad = cantidad;
        this.precioUnitario = precioUnitario;
        this.subtotal = subtotal;
    }
}

export default detalleventa;