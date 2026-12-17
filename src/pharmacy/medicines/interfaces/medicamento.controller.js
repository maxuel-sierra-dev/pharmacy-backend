export const medicamentoController = (medicamentoService) => {

    const getMedicamentos = async (req, res) => {

        try {

            const medicamentos =
                await medicamentoService.getMedicamentos();

            res.status(200).json(medicamentos);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });
        }
    };

    const getMedicamentoById = async (req, res) => {

        try {

            const { id } = req.params;

            const medicamento =
                await medicamentoService.getMedicamentoById(id);

            res.status(200).json(medicamento);

        } catch (error) {

            res.status(404).json({
                message: error.message
            });
        }
    };

    const createMedicamento = async (req, res) => {

        try {

            const id =
                await medicamentoService.createMedicamento(req.body);

            res.status(201).json({
                message: 'Medicamento creado correctamente',
                id
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
    };

    const uploadMedicamentos = async (req, res) => {

        try {

            if (!req.file) {

                return res.status(400).json({
                    message: 'Archivo requerido'
                });
            }

            const result =
                await medicamentoService.uploadMedicamentos(
                    req.file.path
                );

            res.status(200).json(result);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });
        }
    };

    const updateMedicamento = async (req, res) => {

        try {

            const { id } = req.params;

            await medicamentoService.updateMedicamento(
                id,
                req.body
            );

            res.status(200).json({
                message: 'Medicamento actualizado correctamente'
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
    };

    const deleteMedicamento = async (req, res) => {

        try {

            const { id } = req.params;

            await medicamentoService.deleteMedicamento(id);

            res.status(200).json({
                message: 'Medicamento eliminado correctamente'
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
    };

    return {
        getMedicamentos,
        getMedicamentoById,
        createMedicamento,
        uploadMedicamentos,
        updateMedicamento,
        deleteMedicamento
    };
};