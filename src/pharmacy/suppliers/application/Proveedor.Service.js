import fs from 'fs';
import { parse } from 'csv-parse';
import xlsx from 'xlsx';

export const ProveedorService = (
    proveedorRepository
) => {

    const getProveedores = async () => {
        return await proveedorRepository.getAll();
    };

    const getProveedorById = async (id) => {

        if (!id) {
            throw new Error('El ID es requerido');
        }

        const proveedor =
            await proveedorRepository.getById(id);

        if (!proveedor) {
            throw new Error(
                'Proveedor no encontrado'
            );
        }

        return proveedor;
    };

    const createProveedor = async (data) => {

        const {
            nombre,
            telefono,
            direccion,
            correoElectronico
        } = data;

        if (!nombre) {
            throw new Error(
                'El nombre es requerido'
            );
        }

        return await proveedorRepository.create({
            nombre,
            telefono,
            direccion,
            correoElectronico
        });
    };

    
    const uploadProveedores = async (file) => {

        if (!file) {
            throw new Error(
                'Archivo requerido'
            );
        }

        const extension = file.originalname
            .split('.')
            .pop()
            .toLowerCase();

        let records = [];

        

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

    

        for (const row of records) {

            await proveedorRepository.create({

                nombre: row.Nombre,

                telefono: row.Telefono,

                direccion: row.Direccion,

                correoElectronico:
                    row.Correo_Electronico
            });
        }

        
        fs.unlinkSync(file.path);

        return {
            message:
                'Archivo procesado correctamente'
        };
    };

    const updateProveedor = async (id, data) => {

        if (!id) {
            throw new Error(
                'El ID es requerido'
            );
        }

        const proveedorExistente =
            await proveedorRepository.getById(id);

        if (!proveedorExistente) {
            throw new Error(
                'Proveedor no encontrado'
            );
        }

        await proveedorRepository.update(
            id,
            data
        );
    };

    const deleteProveedor = async (id) => {

        if (!id) {
            throw new Error(
                'El ID es requerido'
            );
        }

        const proveedorExistente =
            await proveedorRepository.getById(id);

        if (!proveedorExistente) {
            throw new Error(
                'Proveedor no encontrado'
            );
        }

        await proveedorRepository.remove(id);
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