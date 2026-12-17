export const usuarioController = (
    usuarioService
) => {

    const getUsuarios = async (req, res) => {

        try {

            const usuarios =
                await usuarioService.getUsuarios();

            res.status(200).json(usuarios);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });
        }
    };

    const getUsuarioById = async (req, res) => {

        try {

            const { id } = req.params;

            const usuario =
                await usuarioService.getUsuarioById(id);

            res.status(200).json(usuario);

        } catch (error) {

            res.status(404).json({
                message: error.message
            });
        }
    };

    const createUsuario = async (req, res) => {

        try {

            const id =
                await usuarioService.createUsuario(
                    req.body
                );

            res.status(201).json({
                message:
                    'Usuario creado correctamente',
                id
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
    };

    // =========================
    // LOGIN
    // =========================

    const loginUsuario = async (req, res) => {

        try {

            const {
                correo,
                contrasena
            } = req.body;

            const result =
                await usuarioService.loginUsuario(
                    correo,
                    contrasena
                );

            res.status(200).json(result);

        } catch (error) {

            res.status(401).json({
                message: error.message
            });
        }
    };

    // =========================
    // UPLOAD CSV / EXCEL
    // =========================

    const uploadUsuarios = async (req, res) => {

        try {

            if (!req.file) {

                return res.status(400).json({
                    message:
                        'Archivo requerido'
                });
            }

            const result =
                await usuarioService.uploadUsuarios(
                    req.file
                );

            res.status(200).json(result);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });
        }
    };

    const updateUsuario = async (req, res) => {

        try {

            const { id } = req.params;

            await usuarioService.updateUsuario(
                id,
                req.body
            );

            res.status(200).json({
                message:
                    'Usuario actualizado correctamente'
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
    };

    const deleteUsuario = async (req, res) => {

        try {

            const { id } = req.params;

            await usuarioService.deleteUsuario(id);

            res.status(200).json({
                message:
                    'Usuario eliminado correctamente'
            });

        } catch (error) {

            res.status(400).json({
                message: error.message
            });
        }
    };

    return {

        getUsuarios,
        getUsuarioById,

        createUsuario,
        loginUsuario,

        uploadUsuarios,

        updateUsuario,
        deleteUsuario
    };
};