//import Proveedor from '../../../domain/proveedor/proveedor.Entity.js'; 

export const ProveedorRepository = (db) => {

    const getAll = async () => {

        const [rows] = await db.query(`
            SELECT
                ID_Proveedor,
                Nombre,
                Telefono,
                Direccion,
                Correo_Electronico
            FROM proveedor
        `);

        return rows.map(row => new Proveedor(
            row.ID_Proveedor,
            row.Nombre,
            row.Telefono,
            row.Direccion,
            row.Correo_Electronico
        ));
    };

    const getById = async (id) => {

        const [rows] = await db.query(
            'SELECT * FROM proveedor WHERE ID_Proveedor = ?',
            [id]
        );

        if (rows.length === 0) return null;

        const row = rows[0];

        return new Proveedor(
            row.ID_Proveedor,
            row.Nombre,
            row.Telefono,
            row.Direccion,
            row.Correo_Electronico
        );
    };

    const create = async (data) => {

        const {
            nombre,
            telefono,
            direccion,
            correoElectronico
        } = data;

        const [result] = await db.query(`
            INSERT INTO proveedor
            (
                Nombre,
                Telefono,
                Direccion,
                Correo_Electronico
            )
            VALUES (?, ?, ?, ?)
        `, [
            nombre,
            telefono,
            direccion,
            correoElectronico
        ]);

        return result.insertId;
    };

    const update = async (id, data) => {

        const {
            nombre,
            telefono,
            direccion,
            correoElectronico
        } = data;

        await db.query(`
            UPDATE proveedor
            SET
                Nombre = ?,
                Telefono = ?,
                Direccion = ?,
                Correo_Electronico = ?
            WHERE ID_Proveedor = ?
        `, [
            nombre,
            telefono,
            direccion,
            correoElectronico,
            id
        ]);
    };

    const remove = async (id) => {

        await db.query(
            'DELETE FROM proveedor WHERE ID_Proveedor = ?',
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