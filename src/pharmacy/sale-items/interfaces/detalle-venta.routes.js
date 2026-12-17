
import { Router } from "express";
import { detalleventaControllerInstance} from '../../container/detalle-venta.container.js';

const upload = multer({ dest: 'uploads/' });

const router = Router();


router.get('/detalleVentas/:id', controllerInstance.getDetalleVenta);
router.post('/detalleVentas', controllerInstance.createDetalleventa);
router.put('/detalleVentas/:id', controllerInstance.updateDetalleVenta);
router.post('/detalleVentas', controllerInstance.postDetalleVenta);
router.delete('/detalleVentas/:id', controllerInstance.deleteDetalleVenta);

router.post('/detalleVentas/upload', upload.single('file'), controllerInstance.uploadDetalleVenta);

export default router;