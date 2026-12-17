export const salarioController = (
    salarioService
) => {

    const getSalarios = async (req, res) => {

        try {

            const salarios =
                await salarioService.getSalarios();

            res.status(200).json(salarios);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });
        }
    };

    const getSalarioById = async (req, res) => {

        try {

            const { id } = req.params;

            const salario =
                await salarioService.getSalarioById(id);

            res.status(200).json(salario);

        } catch (error) {

            res.status(404).json({
                message: error.message
            });
        }
    };

    const createSalario = async (req, res) => {

        try {

            const id =
                await salarioService.createSalario(
                    req.body
                );

            res.status(201).json({
                message:
                    'Salario creado correctamente',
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

    const uploadSalarios = async (req, res) => {

        try {

            if (!req.file) {

                return res.status(400).json({
                    message:
                        'Archivo requerido'
                });
            }

            const result =
                await salarioService.uploadSalarios(
                    req.file
                );

            res.status(200).json(result);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });
        }
    };

    const updateSalario = async (req, res) => {

        try {

            const { id } = req.params;

            await salarioService.updateSalario(
                id,
                req.body
            );

            res.status(200).json({
                message:
                    'Salario actualizado correctamente'
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
    };

    const deleteSalario = async (req, res) => {

        try {

            const { id } = req.params;

            await salarioService.deleteSalario(id);

            res.status(200).json({
                message:
                    'Salario eliminado correctamente'
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
    };

    return {

        getSalarios,
        getSalarioById,

        createSalario,
        uploadSalarios,

        updateSalario,
        deleteSalario
    };
};