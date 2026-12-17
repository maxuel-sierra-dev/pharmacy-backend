//import factura from "../domain/factura/factura.Entity.js";

export const facturaRepository = (db) => {

  const getById = async (id) => {
    const [rows] = await db.execute(
      'SELECT * FROM factura WHERE ID_Factura = ?',
      [id]
    );

    if (rows.length === 0) return null;

    const row = rows[0];

    return new factura(
      row.ID_Factura,
      row.ID_Venta,
      row.Fecha_Factura,
      row.Metodo_Pago
    );
  };

  const create = async (data) => {
    const [result] = await db.execute(
      `INSERT INTO factura (ID_Venta, Metodo_Pago)
       VALUES (?, ?)`,
      [data.ID_Venta, data.Metodo_Pago]
    );

    return {
      ID_Factura: result.insertId,
      ...data
    };
  };

  const findFacturaConVenta = async () => {
  const [rows] = await db.execute(`
    SELECT 
      f.ID_Factura,
      f.Fecha_Factura,
      f.Metodo_Pago,
      v.Total
    FROM factura f
    JOIN venta v ON f.ID_Venta = v.ID_Venta
  `);

  return rows;
};

  const remove = async (id) => {
    await db.execute(
      'DELETE FROM factura WHERE ID_Factura = ?',
      [id]
    );

    return { message: 'Factura eliminada correctamente' };
  };

  return { getById, create, remove, findFacturaConVenta };
};