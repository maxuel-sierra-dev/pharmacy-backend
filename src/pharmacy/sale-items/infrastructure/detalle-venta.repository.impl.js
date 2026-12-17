//import DetalleVenta from './domain/Detalle_venta/Detalle_venta.Entity.js';

export const DetalleVentaRepositoryImpl = (db) => {

  const create = async (detalle) => {
    try {
      const [result] = await db.execute(
        `INSERT INTO detalle_venta 
        (ID_Venta, ID_Medicamento, Cantidad, Precio_Unitario, Subtotal) 
        VALUES (?, ?, ?, ?, ?)`,
        [
          detalle.idVenta,
          detalle.idMedicamento,
          detalle.cantidad,
          detalle.precioUnitario,
          detalle.subtotal
        ]
      );

      return new DetalleVenta(
        result.insertId,
        detalle.idVenta,
        detalle.idMedicamento,
        detalle.cantidad,
        detalle.precioUnitario,
        detalle.subtotal
      );

    } catch (error) {

      // 
      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        throw new Error('La venta o el medicamento no existe');
      }

      throw new Error('Error al crear el detalle de venta: ' + error.message);
    }
  };


  //
  const findByVentaId = async (idVenta) => {
    try {
      const [rows] = await db.execute(
        `SELECT * FROM detalle_venta WHERE ID_Venta = ?`,
        [idVenta]
      );

      return rows.map(row => new DetalleVenta(
        row.ID_Detalle,
        row.ID_Venta,
        row.ID_Medicamento,
        row.Cantidad,
        row.Precio_Unitario,
        row.Subtotal
      ));

    } catch (error) {
      throw new Error('Error al buscar detalles de venta');
    }
  };


  //Con JOIN (usar modelo bien)
  const findDetalleCompleto = async (idVenta) => {
    try {
      const [rows] = await db.execute(
        `SELECT 
            dv.ID_Detalle,
            dv.Cantidad,
            dv.Precio_Unitario,
            dv.Subtotal,
            m.Nombre AS Medicamento,
            m.Precio AS Precio_Medicamento
         FROM detalle_venta dv
         INNER JOIN medicamento m 
            ON dv.ID_Medicamento = m.ID_Medicamento
         WHERE dv.ID_Venta = ?`,
        [idVenta]
      );

      return rows; // aquí puedes mapear si quieres a otra entidad más completa

    } catch (error) {
      throw new Error('Error al obtener detalle completo');
    }
  };


  const remove = async (id) => {
    try {
      const [result] = await db.execute(
        `DELETE FROM detalle_venta WHERE ID_Detalle = ?`,
        [id]
      );

      if (result.affectedRows === 0) {
        throw new Error('No existe ese detalle de venta');
      }

      return { message: 'Detalle eliminado' };

    } catch (error) {

      if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        throw new Error('No se puede eliminar porque está relacionado');
      }

      throw new Error('Error al eliminar: ' + error.message);
    }
  };


  return {
    create,
    findByVentaId,
    findDetalleCompleto, //<-este es el importante
    delete: remove
  };
};