//import  { ClienteRepository } from '../../infrastructure/databases/cliente.repository.impl.js';
//import { ClienteRepository } from '../../infrastructure/databases/cliente.repositories/cliente.repository.impl.js';

import {parse} from 'csv-parse';
import fs from 'fs';


export const clienteService = (db) => {

    const clienteRepository = ClienteRepository(db);

    const getCliente = async (id) => {
        if (!id){
            throw new Error('ID is required');
        }

        const cliente = await clienteRepository.getById(id);
         
        if (!cliente) {
            throw new Error('Cliente not found');
        }
        return cliente;
    };

   // return { getCliente };

    const createCliente = async (clienteData) => {
        if (!clienteData || !clienteData.name || !clienteData.email) {
            throw new Error('Name and email are required');
        }
        /*
        const newCliente = await clienteRepository.create(clienteData);
        return newCliente;
*/

        const exists = await 
        clienteRepository.findByEmail(clienteData.email);
        if (exists) {
            throw new Error('Cliente with this email already exists');
        }

        const newCliente = await clienteRepository.create(clienteData);
        return newCliente;
    };

    const updateCliente = async (id, clienteData) => {
        if (!id) {
            throw new Error('ID is required');
        }
        if (!clienteData || !clienteData.name || !clienteData.email) {
            throw new Error('Name and email are required');
        }

        const existing = await clienteRepository.getById(id);
        if (!existing) {
            throw new Error('Cliente not found');
        }

        //const updatedCliente = await clienteRepository.update(id, clienteData);
        return await clienteRepository.update(id, clienteData);
    }


    const uploadCliente = async (file) => {
    if (!file) {
        throw new Error('File is required');
    }

    const clientes = [];

    return new Promise((resolve, reject) => {

        fs.createReadStream(file.path)
            .pipe(parse({ columns: true, trim: true }))
            .on('data', (row) => {
                clientes.push(row);
            })
            .on('end', async () => {
                try {

                    const results = [];

                    for (const c of clientes) {

                        //Validación igual que createCliente
                        if (!c.name || !c.email) {
                            continue; // o throw si quieres estricto
                        }

                        const exists = await clienteRepository.findByEmail(c.email);
                        if (exists) {
                            continue; // evitar duplicados
                        }

                        const nuevo = await clienteRepository.create({
                            name: c.name,
                            email: c.email
                        });

                        results.push(nuevo);
                    }

                    resolve(results);

                } catch (error) {
                    reject(error);
                }
            })
            .on('error', reject);
    });
};


    const deleteCliente = async (id) => {
        if (!id) {
            throw new Error('ID is required');
        }

        await clienteRepository.remove(id);
    };
    

    return { getCliente, createCliente, updateCliente,uploadCliente, deleteCliente };
};
