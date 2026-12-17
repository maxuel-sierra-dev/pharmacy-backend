export const ReporteController = (
    reporteService
) => {

    const getReportes = async (req, res) => {

        try {

            const reportes =
                await reporteService.getReportes();

            res.status(200).json(reportes);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });
        }
    };

    const getReporteByMedicamento = async (req, res) => {

        try {

            const { id } = req.params;

            const reporte =
                await reporteService.getReporteByMedicamento(
                    id
                );

            res.status(200).json(reporte);

        } catch (error) {

            res.status(404).json({
                message: error.message
            });
        }
    };

    return {
        getReportes,
        getReporteByMedicamento
    };
};