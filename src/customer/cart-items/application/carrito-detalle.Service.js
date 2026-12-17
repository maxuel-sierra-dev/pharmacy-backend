

export const CarritoDetalleService = (carritoDetalleRepository) => {

    const getAll = async () => {
        return await carritoDetalleRepository.getAll();
    };

    const getById = async (id) => {
        
        if (!id) throw new Error('ID is required');

        const detalle = await carritoDetalleRepository.getById(id);

        if (!detalle) throw new Error('CarritoDetalle not found');

        return detalle;
    };

    const create = async (data) => {
        const { carritoId, productoId, cantidad, precioUnitario } = data;

        if (!carritoId || !productoId) {
            throw new Error('carritoId y productoId son requeridos');
        }

        if (cantidad <= 0) {
            throw new Error('Cantidad inválida');
        }

        if (precioUnitario <= 0) {
            throw new Error('Precio inválido');
        }

        return await carritoDetalleRepository.create({
            carritoId,
            productoId,
            cantidad,
            precioUnitario
        });
    };

    const update = async (id, data) => {
        if (!id) throw new Error('ID is required');

        return await carritoDetalleRepository.update(id, data);
    };

    const remove = async (id) => {
        if (!id) throw new Error('ID is required');

        return await carritoDetalleRepository.remove(id);
    };

    return {
        getAll,
        getById,
        create,
        update,
        remove
    };
};