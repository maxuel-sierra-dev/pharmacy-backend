import { Router } from 'express';
import { carritoControllerInstance} from '../../container/carrito.container.js';

const router = Router();

// rutas
router.get('/carritos/usuario/:ID_Usuario', carritoControllerInstance.getCarritoByUsuario);
router.get('/carritos/:id', carritoControllerInstance.getCarritoById);
router.post('/carritos', carritoControllerInstance.createCarrito);
router.delete('/carritos/:id', carritoControllerInstance.deleteCarrito);

export default router;