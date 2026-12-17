//import usuario from '../../domain/usuario/usuario.js';

export const UsuarioRepository = (db) => {

    const getAll = async () => {

        const [rows] = await db.query(`
            SELECT
                ID_Usuario,
                Nombre,
                Apellido,
                Correo,
                Rol,
                Fecha_Registro
            FROM usuario
        `);

        return rows.map(row => new usuario(
            row.ID_Usuario,
            row.Nombre,
            row.Apellido,
            row.Correo,
            null, // no devolver contraseña
            row.Rol,
            row.Fecha_Registro
        ));
    };

    const getById = async (id) => {

        const [rows] = await db.query(
            `SELECT
                ID_Usuario,
                Nombre,
                Apellido,
                Correo,
                Rol,
                Fecha_Registro
            FROM usuario
            WHERE ID_Usuario = ?`,
            [id]
        );

        if (rows.length === 0) return null;

        const row = rows[0];

        return new usuario(
            row.ID_Usuario,
            row.Nombre,
            row.Apellido,
            row.Correo,
            null, // no devolver contraseña
            row.Rol,
            row.Fecha_Registro
        );
    };

    const getByCorreo = async (correo) => {

        const [rows] = await db.query(
            'SELECT * FROM usuario WHERE Correo = ?',
            [correo]
        );

        if (rows.length === 0) return null;

        const row = rows[0];

        return new usuario(
            row.ID_Usuario,
            row.Nombre,
            row.Apellido,
            row.Correo,
            row.Contrasena,
            row.Rol,
            row.Fecha_Registro
        );
    };

    const create = async (data) => {

        const {
            nombre,
            apellido,
            correo,
            contrasena,
            rol
        } = data;

        const [result] = await db.query(`
            INSERT INTO usuario
            (
                Nombre,
                Apellido,
                Correo,
                Contrasena,
                Rol
            )
            VALUES (?, ?, ?, ?, ?)
        `, [
            nombre,
            apellido,
            correo,
            contrasena,
            rol || 'cliente'
        ]);

        return result.insertId;
    };

    const update = async (id, data) => {

        const {
            nombre,
            apellido,
            correo,
            contrasena,
            rol
        } = data;

        await db.query(`
            UPDATE usuario
            SET
                Nombre = ?,
                Apellido = ?,
                Correo = ?,
                Contrasena = ?,
                Rol = ?
            WHERE ID_Usuario = ?
        `, [
            nombre,
            apellido,
            correo,
            contrasena,
            rol,
            id
        ]);
    };

    const remove = async (id) => {

        await db.query(
            'DELETE FROM usuario WHERE ID_Usuario = ?',
            [id]
        );
    };

    return {
        getAll,
        getById,
        getByCorreo,
        create,
        update,
        remove
    };
};