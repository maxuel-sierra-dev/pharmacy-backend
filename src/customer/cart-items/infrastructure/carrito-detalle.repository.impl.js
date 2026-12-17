
export const CarritoDetalleRepository = (db) => {

    const getAll = async () => {
        const [rows] = await db.query('SELECT * FROM carrito_detalle');

        return rows.map(row => new CarritoDetalle(
            row.ID_Detalle,
            row.ID_Carrito,
            row.ID_Medicamento,
            row.Cantidad,
            row.Precio
        ));
    };

    const getById = async (id) => {
        const [rows] = await db.query(
            'SELECT * FROM carrito_detalle WHERE ID_Detalle = ?',
            [id]
        );

        if (rows.length === 0) return null;

        const row = rows[0];

        return new CarritoDetalle(
            row.ID_Detalle,
            row.ID_Carrito,
            row.ID_Medicamento,
            row.Cantidad,
            row.Precio
        );
    };

    const create = async (data) => {
        const { carritoId, productoId, cantidad, precioUnitario } = data;

        const [result] = await db.query(
            `INSERT INTO carrito_detalle (ID_Carrito, ID_Medicamento, Cantidad, Precio)
             VALUES (?, ?, ?, ?)`,
            [carritoId, productoId, cantidad, precioUnitario]
        );
        return result.insertId;
    };

    const update = async (id, data) => {
        const { carritoId, productoId, cantidad, precioUnitario } = data;

        await db.query(
            `UPDATE carrito_detalle 
             SET ID_Carrito = ?, ID_Medicamento = ?, Cantidad = ?, Precio = ?
             WHERE ID_Detalle = ?`,
            [carritoId, productoId, cantidad, precioUnitario, id]
        );
    };

    const remove = async (id) => {
        await db.query(
            'DELETE FROM carrito_detalle WHERE ID_Detalle = ?',
            [id]
        );
    };

    return {
        getAll,
        getById,
        create,
        update,
        remove
    };
};