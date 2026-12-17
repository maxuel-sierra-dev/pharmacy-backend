//import medicamento from '../../domain/medicamento/medicamento.js';
//import Medicamento from '../../../domain/medicamento/medicamento.Entity.js';

import fs from 'fs';
import { parse } from 'csv-parse';

export const MedicamentoRepository = (db) => {

    const getAll = async () => {

        const [rows] = await db.query(`
            SELECT
                m.ID_Medicamento,
                m.Nombre,
                m.Descripcion,
                m.Precio,
                m.Fecha_Vencimiento,
                m.ID_Proveedor
            FROM medicamento m
        `);

        return rows.map(row => new Medicamento(
            row.ID_Medicamento,
            row.Nombre,
            row.Descripcion,
            row.Precio,
            row.Fecha_Vencimiento,
            row.ID_Proveedor
        ));
    };

    const getById = async (id) => {

        const [rows] = await db.query(
            'SELECT * FROM medicamento WHERE ID_Medicamento = ?',
            [id]
        );

        if (rows.length === 0) return null;

        const row = rows[0];

        return new Medicamento(
            row.ID_Medicamento,
            row.Nombre,
            row.Descripcion,
            row.Precio,
            row.Fecha_Vencimiento,
            row.ID_Proveedor
        );
    };

    const create = async (data) => {

        const {
            nombre,
            descripcion,
            precio,
            fechaVencimiento,
            proveedorId
        } = data;

        const [result] = await db.query(`
            INSERT INTO medicamento
            (
                Nombre,
                Descripcion,
                Precio,
                Fecha_Vencimiento,
                ID_Proveedor
            )
            VALUES (?, ?, ?, ?, ?)
        `, [
            nombre,
            descripcion,
            precio,
            fechaVencimiento,
            proveedorId
        ]);

        return result.insertId;
    };

    const uploadCSV = async (filePath, inventarioRepository) => {

        const records = [];

        const parser = fs
            .createReadStream(filePath)
            .pipe(parse({
                columns: true,
                skip_empty_lines: true
            }));

        for await (const row of parser) {
            records.push(row);
        }

        for (const row of records) {

            // crear medicamento
            const medicamentoId = await create({
                nombre: row.Nombre,
                descripcion: row.Descripcion,
                precio: row.Precio,
                fechaVencimiento: row.Fecha_Vencimiento,
                proveedorId: row.ID_Proveedor
            });

            // crear inventario
            await inventarioRepository.create({
                medicamentoId,
                cantidad: row.Cantidad_Disponible,
                fechaActualizacion: new Date()
            });
        }

        return {
            message: 'CSV cargado correctamente'
        };
    };

    const update = async (id, data) => {

        const {
            nombre,
            descripcion,
            precio,
            fechaVencimiento,
            proveedorId
        } = data;

        await db.query(`
            UPDATE medicamento
            SET
                Nombre = ?,
                Descripcion = ?,
                Precio = ?,
                Fecha_Vencimiento = ?,
                ID_Proveedor = ?
            WHERE ID_Medicamento = ?
        `, [
            nombre,
            descripcion,
            precio,
            fechaVencimiento,
            proveedorId,
            id
        ]);
    };

    const remove = async (id) => {

        await db.query(
            'DELETE FROM medicamento WHERE ID_Medicamento = ?',
            [id]
        );
    };

    return {
        getAll,
        getById,
        create,
        uploadCSV,
        update,
        remove
    };
};