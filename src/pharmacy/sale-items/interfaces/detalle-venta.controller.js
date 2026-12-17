export const detalleVentaController = (detalleVentaService) => {

    const getDetalleVenta = async (req, res) => {

        try {
            const { id } = req.params;
            const detalleVenta = await detalleVentaService.getDetalleVenta(id);
            res.json(detalleVenta);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
/*
    return {
        getDetalleVenta
    };
*/
    const createDetalleventa = async (req, res) => {

        try {
            const detalleVentaData = req.body;
            const newDetalleVenta = await detalleVentaService.createDetalleVenta(detalleVentaData);
            res.status(201).json(newDetalleVenta);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
};
/*
    return {
        getDetalleVenta,
        createDetalleventa
    };
*/
    const updateDetalleVenta = async (req, res) => {
        try {
            const { id } = req.params;
            const detalleVentaData = req.body;
            const updatedDetalleVenta = await detalleVentaService.updateDetalleVenta(id, detalleVentaData);
            res.json(updatedDetalleVenta);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
/*
    return {
        getDetalleVenta,
        createDetalleventa,
        updateDetalleVenta
    };
*/

    const postDetalleVenta = async (req, res) => {
        try {
            const detalleVentaData = req.body;
            const newDetalleVenta = await detalleVentaService.postDetalleVenta(detalleVentaData);
            res.status(201).json(newDetalleVenta);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
/*
    return {
        getDetalleVenta,
        createDetalleventa,
        postDetalleVenta
    };
    */

    const deleteDetalleVenta = async (req, res) => {
        try {
            const { id } = req.params;
            await detalleVentaService.deleteDetalleVenta(id);
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
    const uploadDetalleVenta = async (req, res) => {
        try {
            const file = req.file;
            const result = await detalleVentaService.uploadDetalleVenta(file);
            res.json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    return {
        getDetalleVenta,
        createDetalleventa,
        postDetalleVenta,
        deleteDetalleVenta,
        uploadDetalleVenta
    };
}