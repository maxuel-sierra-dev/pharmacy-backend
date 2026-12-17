
export const CarritoDetalleController = (carritoDetalleService) => {

    const createCarritoDetalle = async (req, res) => {
        try {
            const data = req.body;

            const id = await carritoDetalleService.create(data);

            res.status(201).json({ id });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };

    const getAllCarritoDetalles = async (req, res) => {
        try {
            
            const data = await carritoDetalleService.getAll();

            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    const getCarritoDetalleById = async (req, res) => {
        try {
            const { id } = req.params;

            const data = await carritoDetalleService.getById(id);

            res.status(200).json(data);
        } catch (error) {

            if (error.message === 'CarritoDetalle not found') {
                return res.status(404).json({ error: error.message });
            }

            res.status(400).json({ error: error.message });
        }
    };

    const updateCarritoDetalle = async (req, res) => {
        try {
            const { id } = req.params;

            await carritoDetalleService.update(id, req.body);

            res.status(200).json({ message: 'Actualizado correctamente' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };

    const removeCarritoDetalle = async (req, res) => {
        try {
            const { id } = req.params;

            await carritoDetalleService.remove(id);

            res.status(200).json({ message: 'Eliminado correctamente' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };

    return {
        createCarritoDetalle,
        getAllCarritoDetalles,
        getCarritoDetalleById,
        updateCarritoDetalle,
        removeCarritoDetalle
    };
};