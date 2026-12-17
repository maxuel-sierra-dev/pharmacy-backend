import { Router } from 'express';
import { facturaControllerInstance} from '../../container/factura.container.js';

import multer from 'multer';

const upload = multer({ dest: 'uploads/' });

const router = Router();


// rutas
router.get('/facturas/:id', controllerInstance.getFacturaById);
router.post('/facturas', controllerInstance.createFactura);
router.get('/facturas-con-venta', controllerInstance.findFacturaConVenta);
router.delete('/facturas/:id', controllerInstance.deleteFactura);

//router.post('/facturas/upload', upload.single('file'), controllerInstance.uploadFactura);

export default router;