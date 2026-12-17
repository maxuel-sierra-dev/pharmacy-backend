export class CarritoDetalle {
    constructor(ID_Detalle,ID_Carrito,ID_Medicamento, Cantidad, Precio) {
        this.id = ID_Detalle;
        this.carritoId = ID_Carrito;
        this.productoId = ID_Medicamento;
        this.cantidad = Cantidad;
        this.precioUnitario = Precio;
    }
}
export default CarritoDetalle;