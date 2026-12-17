export const facturaService = (facturaRepository) => {


    const createFactura = async (data) => {

        if (!data.ID_Venta || isNaN(data.ID_Venta)) {
            throw new Error('ID de venta inválido');
        }

        if (!data.Metodo_Pago || typeof data.Metodo_Pago !== 'string') {
            throw new Error('Método de pago inválido');

        }else if (data.Metodo_Pago.length > 50) {
            throw new Error('El método de pago no puede exceder los 50 caracteres');
        }

        return await facturaRepository.create(data);
    };


    const getFacturaById = async (id) => {

        if (!id || isNaN(id)) {
            throw new Error('ID de factura inválido');
        }

        const factura = await facturaRepository.getById(id);

        if (!factura) {
            throw new Error('Factura no encontrada');
        }

        return factura;
    };
    const deleteFactura = async (id) => {

        if (!id || isNaN(id)) {
            throw new Error('ID de factura inválido');
        }

        const factura = await facturaRepository.getById(id);

        if (!factura) {
            throw new Error('Factura no encontrada');
        }

        return await facturaRepository.remove(id);
    };

    const findFacturaConVenta = async () => {
        return await facturaRepository.findFacturaConVenta();
    };

    return{
    createFactura,
    getFacturaById,
    deleteFactura
    }


};