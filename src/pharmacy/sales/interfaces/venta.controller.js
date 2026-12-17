export const ventaController = (
    ventaService
) => {

    const getVentas = async (req, res) => {

        try {

            const ventas =
                await ventaService.getVentas();

            res.status(200).json(ventas);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });
        }
    };

    const getVentaById = async (req, res) => {

        try {

            const { id } = req.params;

            const venta =
                await ventaService.getVentaById(id);

            res.status(200).json(venta);

        } catch (error) {

            res.status(404).json({
                message: error.message
            });
        }
    };

    const createVenta = async (req, res) => {

        try {

            const id =
                await ventaService.createVenta(
                    req.body
                );

            res.status(201).json({
                message:
                    'Venta creada correctamente',
                id
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
    };

    // =========================
    // UPLOAD CSV / EXCEL
    // =========================

    const uploadVentas = async (req, res) => {

        try {

            if (!req.file) {

                return res.status(400).json({
                    message:
                        'Archivo requerido'
                });
            }

            const result =
                await ventaService.uploadVentas(
                    req.file
                );

            res.status(200).json(result);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });
        }
    };

    const updateVenta = async (req, res) => {

        try {

            const { id } = req.params;

            await ventaService.updateVenta(
                id,
                req.body
            );

            res.status(200).json({
                message:
                    'Venta actualizada correctamente'
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
    };

    const deleteVenta = async (req, res) => {

        try {

            const { id } = req.params;

            await ventaService.deleteVenta(id);

            res.status(200).json({
                message:
                    'Venta eliminada correctamente'
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
    };

    return {

        getVentas,
        getVentaById,

        createVenta,
        uploadVentas,

        updateVenta,
        deleteVenta
    };
};