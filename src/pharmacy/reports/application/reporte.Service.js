export const ReporteService = (
    reporteRepository
) => {

    const getReportes = async () => {

        return await reporteRepository.getAll();
    };

    const getReporteByMedicamento = async (idMedicamento) => {

        if (!idMedicamento) {

            throw new Error(
                'El ID del medicamento es requerido'
            );
        }

        const reporte =
            await reporteRepository.getByMedicamento(
                idMedicamento
            );

        if (!reporte || reporte.length === 0) {

            throw new Error(
                'No hay datos para este medicamento'
            );
        }

        return reporte;
    };

    return {
        getReportes,
        getReporteByMedicamento
    };
};