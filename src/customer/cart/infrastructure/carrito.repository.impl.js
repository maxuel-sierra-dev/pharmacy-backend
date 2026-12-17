// carrito.repository.impl.js
export const CarritoRepository = (db) => {

    const create = async (data) => {
        const { ID_Usuario } = data;

        const [result] = await db.query(`
            INSERT INTO carrito (ID_Usuario)
            VALUES (?)
        `, [ID_Usuario]);

        return result;
    };

    const getByUsuario = async (ID_Usuario) => {
        const [rows] = await db.query(`
            SELECT * 
            FROM carrito
            WHERE ID_Usuario = ?
        `, [ID_Usuario]);

        return rows;//[0] 
    };

    const getById = async (id) => {
        const [rows] = await db.query(`
            SELECT * 
            FROM carrito
            WHERE ID_Carrito = ?
        `, [id]);

        return rows[0];
    };

    const deleteCarrito = async (id) => {
        const [result] = await db.query(`
            DELETE FROM carrito
            WHERE ID_Carrito = ?
        `, [id]);

        return result;
    };

    return {
        create,
        getByUsuario,
        getById,
        deleteCarrito
    };
};