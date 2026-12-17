//import reporte from '../../domain/reporte/reporte.js';

export const ReporteRepository = (db) => {

    const getAll = async () => {

        const [rows] = await db.query(`
            SELECT
                ID_Medicamento,
                Nombre,
                total_vendido,
                mes,
                año
            FROM vista_medicamentos_rotacion
        `);

        return rows.map(row => new reporte(
            row.ID_Medicamento,
            row.Nombre,
            row.total_vendido,
            row.mes,
            row.año
        ));
    };

    const getByMedicamento = async (idMedicamento) => {

        const [rows] = await db.query(`
            SELECT
                ID_Medicamento,
                Nombre,
                total_vendido,
                mes,
                año
            FROM vista_medicamentos_rotacion
            WHERE ID_Medicamento = ?
        `, [idMedicamento]);

        return rows.map(row => new reporte(
            row.ID_Medicamento,
            row.Nombre,
            row.total_vendido,
            row.mes,
            row.año
        ));
    };

    return {
        getAll,
        getByMedicamento
    };
};