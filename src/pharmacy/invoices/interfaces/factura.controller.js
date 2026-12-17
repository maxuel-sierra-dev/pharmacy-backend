export const facturaController = (facturaService) => {

const createFactura = async (req, res) => {
    try {
        const data = req.body;
        const newFactura = await facturaService.createFactura(data);
        res.status(201).json(newFactura);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getFacturaById = async (req, res) => {
    try {
        const id = req.params.id;
        const factura = await facturaService.getFacturaById(id);
        res.status(200).json(factura);
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
};

const findFacturaConVenta = async (req, res) => {
    try {
        const facturas = await facturaService.findFacturaConVenta();
        res.status(200).json(facturas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteFactura = async (req, res) => {
    try {
        const id = req.params.id;
        await facturaService.deleteFactura(id);
        res.status(204).send();
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
};

return{
createFactura,
getFacturaById,
deleteFactura,
findFacturaConVenta
}



}