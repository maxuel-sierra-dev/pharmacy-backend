export const proveedorController = (
    proveedorService
) => {

    const getProveedores = async (req, res) => {

        try {

            const proveedores =
                await proveedorService.getProveedores();

            res.status(200).json(proveedores);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });
        }
    };

    const getProveedorById = async (req, res) => {

        try {

            const { id } = req.params;

            const proveedor =
                await proveedorService.getProveedorById(id);

            res.status(200).json(proveedor);

        } catch (error) {

            res.status(404).json({
                message: error.message
            });
        }
    };

    const createProveedor = async (req, res) => {

        try {

            const id =
                await proveedorService.createProveedor(
                    req.body
                );

            res.status(201).json({
                message:
                    'Proveedor creado correctamente',
                id
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
    };

    // =========================
    // UPLOAD CSV Y EXCEL
    // =========================

    const uploadProveedores = async (req, res) => {

        try {

            if (!req.file) {

                return res.status(400).json({
                    message:
                        'Archivo requerido'
                });
            }

            const result =
                await proveedorService.uploadProveedores(
                    req.file
                );

            res.status(200).json(result);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });
        }
    };

    const updateProveedor = async (req, res) => {

        try {

            const { id } = req.params;

            await proveedorService.updateProveedor(
                id,
                req.body
            );

            res.status(200).json({
                message:
                    'Proveedor actualizado correctamente'
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
    };

    const deleteProveedor = async (req, res) => {

        try {

            const { id } = req.params;

            await proveedorService.deleteProveedor(id);

            res.status(200).json({
                message:
                    'Proveedor eliminado correctamente'
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
        
    };

    return {
        getProveedores,
        getProveedorById,
        createProveedor,
        uploadProveedores,
        updateProveedor,
        deleteProveedor
    };
};