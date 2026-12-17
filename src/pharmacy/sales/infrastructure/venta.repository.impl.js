//import venta from '../../domain/venta/venta.js';

export const VentaRepository = (db) => {

    const getAll = async () => {

        const [rows] = await db.query(`
            SELECT
                v.ID_Venta,
                v.Fecha_Venta,
                v.ID_Cliente,
                v.Total,

                c.Nombre,
                c.Apellido,
                c.Correo

            FROM venta v

            LEFT JOIN usuario c
            ON v.ID_Cliente = c.ID_Usuario
        `);

        return rows.map(row => ({
            venta: new venta(
                row.ID_Venta,
                row.Fecha_Venta,
                row.ID_Cliente,
                row.Total
            ),

            cliente: row.ID_Cliente ? {
                Nombre: row.Nombre,
                Apellido: row.Apellido,
                Correo: row.Correo
            } : null
        }));
    };

    const getById = async (id) => {

        const [rows] = await db.query(`
            SELECT
                v.ID_Venta,
                v.Fecha_Venta,
                v.ID_Cliente,
                v.Total,

                c.Nombre,
                c.Apellido,
                c.Correo

            FROM venta v

            LEFT JOIN usuario c
            ON v.ID_Cliente = c.ID_Usuario

            WHERE v.ID_Venta = ?
        `, [id]);

        if (rows.length === 0) return null;

        const row = rows[0];

        return {
            venta: new venta(
                row.ID_Venta,
                row.Fecha_Venta,
                row.ID_Cliente,
                row.Total
            ),

            cliente: row.ID_Cliente ? {
                Nombre: row.Nombre,
                Apellido: row.Apellido,
                Correo: row.Correo
            } : null
        };
    };

    const create = async (data) => {

        const {
            clienteId,
            total
        } = data;

        const [result] = await db.query(`
            INSERT INTO venta
            (
                ID_Cliente,
                Total
            )
            VALUES (?, ?)
        `, [
            clienteId,
            total
        ]);

        return result.insertId;
    };

    const update = async (id, data) => {

        const {
            clienteId,
            total
        } = data;

        await db.query(`
            UPDATE venta
            SET
                ID_Cliente = ?,
                Total = ?
            WHERE ID_Venta = ?
        `, [
            clienteId,
            total,
            id
        ]);
    };

    const remove = async (id) => {

        await db.query(
            'DELETE FROM venta WHERE ID_Venta = ?',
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