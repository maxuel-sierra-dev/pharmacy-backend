export const MedicamentoService = (
    medicamentoRepository,
    inventarioRepository
) => {

    const getMedicamentos = async () => {
        return await medicamentoRepository.getAll();
    };

    const getMedicamentoById = async (id) => {

        if (!id) {
            throw new Error('El ID es requerido');
        }

        const medicamento = await medicamentoRepository.getById(id);

        if (!medicamento) {
            throw new Error('Medicamento no encontrado');
        }

        return medicamento;
    };

    const createMedicamento = async (data) => {

        const {
            nombre,
            descripcion,
            precio,
            fechaVencimiento,
            proveedorId,
            cantidad
        } = data;

        if (!nombre || !precio || !cantidad) {
            throw new Error(
                'Nombre, precio y cantidad son requeridos'
            );
        }

        // crear medicamento
        const medicamentoId = await medicamentoRepository.create({
            nombre,
            descripcion,
            precio,
            fechaVencimiento,
            proveedorId
        });

        // crear inventario
        await inventarioRepository.create({
            medicamentoId,
            cantidad,
            fechaActualizacion: new Date()
        });

        return medicamentoId;
    };

    const uploadMedicamentos = async (filePath) => {

        return await medicamentoRepository.uploadCSV(
            filePath,
            inventarioRepository
        );
    };

    const updateMedicamento = async (id, data) => {

        if (!id) {
            throw new Error('El ID es requerido');
        }

        const medicamentoExistente =
            await medicamentoRepository.getById(id);

        if (!medicamentoExistente) {
            throw new Error('Medicamento no encontrado');
        }

        await medicamentoRepository.update(id, data);
    };

    const deleteMedicamento = async (id) => {

        if (!id) {
            throw new Error('El ID es requerido');
        }

        const medicamentoExistente =
            await medicamentoRepository.getById(id);

        if (!medicamentoExistente) {
            throw new Error('Medicamento no encontrado');
        }

        await medicamentoRepository.remove(id);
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