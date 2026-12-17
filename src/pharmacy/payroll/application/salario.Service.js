import fs from 'fs';
import { parse } from 'csv-parse';
import xlsx from 'xlsx';

export const SalarioService = (
    salarioRepository
) => {

    const getSalarios = async () => {

        return await salarioRepository.getAll();
    };

    const getSalarioById = async (id) => {

        if (!id) {
            throw new Error(
                'El ID es requerido'
            );
        }

        const salario =
            await salarioRepository.getById(id);

        if (!salario) {
            throw new Error(
                'Salario no encontrado'
            );
        }

        return salario;
    };

    const createSalario = async (data) => {

        const {
            empleadoId,
            salarioMonto,
            fechaInicio,
            fechaFin
        } = data;

        if (!empleadoId || !salarioMonto) {

            throw new Error(
                'Empleado y salario son requeridos'
            );
        }

        return await salarioRepository.create({

            empleadoId,
            salarioMonto,
            fechaInicio,
            fechaFin
        });
    };

    // =========================
    // UPLOAD CSV / EXCEL
    // =========================

    const uploadSalarios = async (file) => {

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

            await salarioRepository.create({

                empleadoId:
                    row.ID_Empleado,

                salarioMonto:
                    row.Salario,

                fechaInicio:
                    row.Fecha_Inicio,

                fechaFin:
                    row.Fecha_Fin
            });
        }

        // eliminar archivo temporal
        fs.unlinkSync(file.path);

        return {
            message:
                'Archivo procesado correctamente'
        };
    };

    const updateSalario = async (id, data) => {

        if (!id) {

            throw new Error(
                'El ID es requerido'
            );
        }

        const salarioExistente =
            await salarioRepository.getById(id);

        if (!salarioExistente) {

            throw new Error(
                'Salario no encontrado'
            );
        }

        await salarioRepository.update(
            id,
            data
        );
    };

    const deleteSalario = async (id) => {

        if (!id) {

            throw new Error(
                'El ID es requerido'
            );
        }

        const salarioExistente =
            await salarioRepository.getById(id);

        if (!salarioExistente) {

            throw new Error(
                'Salario no encontrado'
            );
        }

        await salarioRepository.remove(id);
    };

    return {

        getSalarios,
        getSalarioById,

        createSalario,
        uploadSalarios,

        updateSalario,
        deleteSalario
    };
};