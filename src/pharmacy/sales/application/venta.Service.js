import fs from 'fs';
import { parse } from 'csv-parse';
import xlsx from 'xlsx';

export const VentaService = (
    ventaRepository
) => {

    const getVentas = async () => {

        return await ventaRepository.getAll();
    };

    const getVentaById = async (id) => {

        if (!id) {

            throw new Error(
                'El ID es requerido'
            );
        }

        const venta =
            await ventaRepository.getById(id);

        if (!venta) {

            throw new Error(
                'Venta no encontrada'
            );
        }

        return venta;
    };

    const createVenta = async (data) => {

        const {
            clienteId,
            total
        } = data;

        if (!clienteId || !total) {

            throw new Error(
                'Cliente y total son requeridos'
            );
        }

        return await ventaRepository.create({

            clienteId,
            total
        });
    };

    // =========================
    // UPLOAD CSV / EXCEL
    // =========================

    const uploadVentas = async (file) => {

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

            await ventaRepository.create({

                clienteId:
                    row.ID_Cliente,

                total:
                    row.Total
            });
        }

        // eliminar archivo temporal
        fs.unlinkSync(file.path);

        return {
            message:
                'Archivo procesado correctamente'
        };
    };

    const updateVenta = async (id, data) => {

        if (!id) {

            throw new Error(
                'El ID es requerido'
            );
        }

        const ventaExistente =
            await ventaRepository.getById(id);

        if (!ventaExistente) {

            throw new Error(
                'Venta no encontrada'
            );
        }

        await ventaRepository.update(
            id,
            data
        );
    };

    const deleteVenta = async (id) => {

        if (!id) {

            throw new Error(
                'El ID es requerido'
            );
        }

        const ventaExistente =
            await ventaRepository.getById(id);

        if (!ventaExistente) {

            throw new Error(
                'Venta no encontrada'
            );
        }

        await ventaRepository.remove(id);
    };

    return {

        getVentas,
        getVentaById,

        createVenta,
        uploadVentas,

        updateVenta,
        deleteVenta
    };
};