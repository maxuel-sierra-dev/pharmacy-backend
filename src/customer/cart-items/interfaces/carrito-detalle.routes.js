import { Router } from 'express';
import { carrritodetalleControllerInstance} from '../../container/carrito-detalle.container.js';
const router = Router();


// rutas
router.get('/carrito-detalle', controllerInstance.getAll);

router.get('/carrito-detalle/:id', controllerInstance.getById);

router.post('/carrito-detalle', controllerInstance.create);

router.put('/carrito-detalle/:id', controllerInstance.update);

router.delete('/carrito-detalle/:id', controllerInstance.remove);

export default router;