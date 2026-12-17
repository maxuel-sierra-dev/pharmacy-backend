//import salario from '../../domain/salario/salario.js';
//import Salario from '../../../domain/salario/salario.Entity.js';

export const SalarioRepository = (db) => {

    const getAll = async () => {

        const [rows] = await db.query(`
            SELECT
                s.ID_Salario,
                s.ID_Empleado,
                s.Salario,
                s.Fecha_Inicio,
                s.Fecha_Fin,

                e.Nombre,
                e.Apellido,
                e.Cargo

            FROM salario s

            LEFT JOIN empleado e
            ON s.ID_Empleado = e.ID_Empleado
        `);

        return rows.map(row => ({
            salario: new Salario(
                row.ID_Salario,
                row.ID_Empleado,
                row.Salario,
                row.Fecha_Inicio,
                row.Fecha_Fin
            ),

            empleado: row.ID_Empleado ? {
                Nombre: row.Nombre,
                Apellido: row.Apellido,
                Cargo: row.Cargo
            } : null
        }));
    };

    const getById = async (id) => {

        const [rows] = await db.query(`
            SELECT
                s.ID_Salario,
                s.ID_Empleado,
                s.Salario,
                s.Fecha_Inicio,
                s.Fecha_Fin,

                e.Nombre,
                e.Apellido,
                e.Cargo

            FROM salario s

            LEFT JOIN empleado e
            ON s.ID_Empleado = e.ID_Empleado

            WHERE s.ID_Salario = ?
        `, [id]);

        if (rows.length === 0) return null;

        const row = rows[0];

        return {
            salario: new Salario(
                row.ID_Salario,
                row.ID_Empleado,
                row.Salario,
                row.Fecha_Inicio,
                row.Fecha_Fin
            ),

            empleado: row.ID_Empleado ? {
                Nombre: row.Nombre,
                Apellido: row.Apellido,
                Cargo: row.Cargo
            } : null
        };
    };

    const create = async (data) => {

        const {
            empleadoId,
            salarioMonto,
            fechaInicio,
            fechaFin
        } = data;

        const [result] = await db.query(`
            INSERT INTO salario
            (
                ID_Empleado,
                Salario,
                Fecha_Inicio,
                Fecha_Fin
            )
            VALUES (?, ?, ?, ?)
        `, [
            empleadoId,
            salarioMonto,
            fechaInicio,
            fechaFin
        ]);

        return result.insertId;
    };

    const update = async (id, data) => {

        const {
            empleadoId,
            salarioMonto,
            fechaInicio,
            fechaFin
        } = data;

        await db.query(`
            UPDATE salario
            SET
                ID_Empleado = ?,
                Salario = ?,
                Fecha_Inicio = ?,
                Fecha_Fin = ?
            WHERE ID_Salario = ?
        `, [
            empleadoId,
            salarioMonto,
            fechaInicio,
            fechaFin,
            id
        ]);
    };

    const remove = async (id) => {

        await db.query(
            'DELETE FROM salario WHERE ID_Salario = ?',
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