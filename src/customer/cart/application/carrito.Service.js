//import { CarritoRepository } from '../../infrastructure/databases/carrito.repositories/carrito.repository.impl.js';

export const carritoService = (db) => {

    const carritoRepository = CarritoRepository(db);

    const createCarrito = async (carritoData) => {
        if (!carritoData || !carritoData.ID_Usuario) {
            throw new Error('ID_Usuario is required');
        }

        const newCarrito = await carritoRepository.create(carritoData);
        return newCarrito;

        
    };

    const getCarritoByUsuario = async (ID_Usuario) => {
        if (!ID_Usuario) {
            throw new Error('ID_Usuario is required');
        }

        const carrito = await carritoRepository.getByUsuario(ID_Usuario);
         
        if (!carrito) {
            throw new Error('Carrito not found');
        }
        return carrito;
    };

    const getCarritoById = async (id) => {
        if (!id) {
            throw new Error('ID is required');
        }

        const carrito = await carritoRepository.getById(id);
         
        if (!carrito) {
            throw new Error('Carrito not found');
        }
        return carrito;
    };
    
    const deleteCarrito = async (id) => {
        if (!id) {
            throw new Error('ID is required');
        }

        const carrito = await carritoRepository.getById(id);
         
        if (!carrito) {
            throw new Error('Carrito not found');
        }
        return carrito;
    };

    return{
        createCarrito,
        getCarritoByUsuario,
        getCarritoById,
        deleteCarrito
    }
    
}; 
