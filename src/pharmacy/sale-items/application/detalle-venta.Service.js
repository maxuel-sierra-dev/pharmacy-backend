//import  { Detalle_ventarepository } from '../../infrastructure/databases/Detalle_venta.repository.impl.js';
export const DetalleVentaService = (detalleVentaRepository) => {

  const createDetalle = async (data) => {

    if (typeof data.cantidad !== 'number' || data.cantidad <= 0) {
      throw new Error('Cantidad inválida');
    }

    if (typeof data.precioUnitario !== 'number' || data.precioUnitario <= 0) {
      throw new Error('Precio inválido');
    }

    if (!data.idVenta || !data.idMedicamento) {
      throw new Error('Venta y medicamento son requeridos');
    }

    const subtotal = data.cantidad * data.precioUnitario;

    const detalle = {
      ...data,
      subtotal
    };

    return await detalleVentaRepository.create(detalle);
  };


  const getDetallesByVenta = async (idVenta) => {

    if (!idVenta || isNaN(idVenta)) {
      throw new Error('ID de venta inválido');
    }

    return await detalleVentaRepository.findByVentaId(idVenta);
  };


  return {
    createDetalle,
    getDetallesByVenta
  };
};