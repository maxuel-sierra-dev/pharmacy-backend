export const clienteController = (clienteService) => {

    const getCliente = async (req, res) => {
        try {
            const { id } = req.params;

            const cliente = await clienteService.getCliente(id);

            res.status(200).json(cliente);
        } catch (error) {
            res.status(404).json({ message: error.message });
        }
    };

    const createCliente = async (req, res) => {
        try {
            const clienteData = req.body;

            const newCliente = await clienteService.createCliente(clienteData);

            res.status(201).json(newCliente);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };
    

    const updateCliente = async (req, res) => {
        try {
            const { id } = req.params;
            const clienteData = req.body;

            const updated = await clienteService.updateCliente(id, clienteData);

            res.status(200).json(updated);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };
/*
    const postCliente = async (req, res) => {
        try {
            const clienteData = req.body;

            const newCliente = await clienteService.postCliente(clienteData);

            res.status(201).json(newCliente);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };
    */

    const deleteCliente = async (req, res) => {
        try {
            const { id } = req.params;

            await clienteService.deleteCliente(id);

            res.status(204).send(); // sin contenido
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    const uploadCliente = async (req, res) => {
        try {
            const clienteData = req.file;

            const newCliente = await clienteService.uploadCliente(clienteData);

            res.status(201).json(newCliente);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    return {
        getCliente,
        createCliente,
        updateCliente,
        deleteCliente,
        uploadCliente
    };
};