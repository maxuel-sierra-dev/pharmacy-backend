import fs from 'fs';
import { parse } from 'csv-parse';
import xlsx from 'xlsx';
import bcrypt from 'bcrypt';

export const UsuarioService = (
    usuarioRepository
) => {

    const getUsuarios = async () => {

        return await usuarioRepository.getAll();
    };

    const getUsuarioById = async (id) => {

        if (!id) {

            throw new Error(
                'El ID es requerido'
            );
        }

        const usuario =
            await usuarioRepository.getById(id);

        if (!usuario) {

            throw new Error(
                'Usuario no encontrado'
            );
        }

        return usuario;
    };

    const createUsuario = async (data) => {

        const {
            nombre,
            apellido,
            correo,
            contrasena,
            rol
        } = data;

        if (
            !nombre ||
            !correo ||
            !contrasena
        ) {

            throw new Error(
                'Nombre, correo y contraseña son requeridos'
            );
        }

        // verificar correo existente
        const usuarioExistente =
            await usuarioRepository.getByCorreo(
                correo
            );

        if (usuarioExistente) {

            throw new Error(
                'El correo ya está registrado'
            );
        }

        // encriptar contraseña
        const hashedPassword =
            await bcrypt.hash(contrasena, 10);

        return await usuarioRepository.create({

            nombre,
            apellido,
            correo,

            contrasena:
                hashedPassword,

            rol
        });
    };

    // =========================
    // LOGIN
    // =========================

    const loginUsuario = async (
        correo,
        contrasena
    ) => {

        const usuario =
            await usuarioRepository.getByCorreo(
                correo
            );

        if (!usuario) {

            throw new Error(
                'Correo o contraseña incorrectos'
            );
        }

        const passwordCorrect =
            await bcrypt.compare(
                contrasena,
                usuario.Contrasena
            );

        if (!passwordCorrect) {

            throw new Error(
                'Correo o contraseña incorrectos'
            );
        }

        return {
            message: 'Login exitoso',
            usuario
        };
    };

    // =========================
    // UPLOAD CSV / EXCEL
    // =========================

    const uploadUsuarios = async (file) => {

        if (!file) {

            throw new Error(
                'Archivo requerido'
            );
        }

        const extension =
            file.originalname
                .split('.')
                .pop()
                .toLowerCase();

        let records = [];

        // ================= CSV =================

        if (extension === 'csv') {

            const parser = fs
                .createReadStream(file.path)
                .pipe(parse({
                    columns: true,
                    skip_empty_lines: true
                }));

            for await (const row of parser) {

                records.push(row);
            }
        }

        // ================= EXCEL =================

        else if (
            extension === 'xlsx' ||
            extension === 'xls'
        ) {

            const workbook =
                xlsx.readFile(file.path);

            const sheetName =
                workbook.SheetNames[0];

            const worksheet =
                workbook.Sheets[sheetName];

            records =
                xlsx.utils.sheet_to_json(
                    worksheet
                );
        }

        else {

            throw new Error(
                'Formato no soportado'
            );
        }

        // ================= INSERTAR =================

        for (const row of records) {

            const hashedPassword =
                await bcrypt.hash(
                    row.Contrasena,
                    10
                );

            await usuarioRepository.create({

                nombre: row.Nombre,

                apellido: row.Apellido,

                correo: row.Correo,

                contrasena:
                    hashedPassword,

                rol: row.Rol
            });
        }

        // eliminar archivo temporal
        fs.unlinkSync(file.path);

        return {
            message:
                'Archivo procesado correctamente'
        };
    };

    const updateUsuario = async (id, data) => {

        if (!id) {

            throw new Error(
                'El ID es requerido'
            );
        }

        const usuarioExistente =
            await usuarioRepository.getById(id);

        if (!usuarioExistente) {

            throw new Error(
                'Usuario no encontrado'
            );
        }

        // encriptar contraseña si viene
        if (data.contrasena) {

            data.contrasena =
                await bcrypt.hash(
                    data.contrasena,
                    10
                );
        }

        await usuarioRepository.update(
            id,
            data
        );
    };

    const deleteUsuario = async (id) => {

        if (!id) {

            throw new Error(
                'El ID es requerido'
            );
        }

        const usuarioExistente =
            await usuarioRepository.getById(id);

        if (!usuarioExistente) {

            throw new Error(
                'Usuario no encontrado'
            );
        }

        await usuarioRepository.remove(id);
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