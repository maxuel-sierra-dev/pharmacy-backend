export const carritoController = (carritoService) => {

    const createCarrito = async (req, res) => {
        try {
            const  carritoData = req.body;
            const newCarrito = await carritoService.createCarrito(carritoData);
            res.status(201).json(newCarrito);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };
//
    const getCarritoByUsuario = async (req, res) => {
        try {
            const { ID_Usuario } = req.params;
            const carrito = await carritoService.getCarritoByUsuario(ID_Usuario);
            res.status(200).json(carrito);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    };
//
    const getCarritoById = async (req, res) => {
        try {
            const { id } = req.params;
            const carrito = await carritoService.getCarritoById(id);
            res.status(200).json(carrito);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    };
//
    const deleteCarrito = async (req, res) => {
        try {
            const { id } = req.params;
            await carritoService.deleteCarrito(id);
            res.status(204).send();
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    };
//
    return {
        createCarrito,
        getCarritoByUsuario,
        getCarritoById,
        deleteCarrito
    };
}