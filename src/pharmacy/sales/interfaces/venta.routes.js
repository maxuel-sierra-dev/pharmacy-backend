import { ventaControllerInstance} from '../../container/venta.container.js';
import { Router } from 'express';
import multer from 'multer';

const router = Router();

const upload = multer({ dest: 'uploads/' });


router.get('/ventas',controllerInstance.getVentas);

router.get('/ventas/:id',controllerInstance.getVentaById);

// =========================
// POST
// =========================
router.post('/ventas',controllerInstance.createVenta);
// =========================
// UPLOAD CSV / EXCEL
// =========================
router.post('/ventas/upload',upload.single('file'),controllerInstance.uploadVentas);
// =========================
// PUT
// =========================
router.put('/ventas/:id',controllerInstance.updateVenta);
// =========================
// DELETE
// =========================

router.delete('/ventas/:id',controllerInstance.deleteVenta);

export default router;