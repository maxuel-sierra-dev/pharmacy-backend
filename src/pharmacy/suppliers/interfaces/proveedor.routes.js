import { Router } from 'express';
import multer from 'multer';
import { proveedorControllerInstance} from '../../container/proveedor.container.js';

const router = Router();

const upload = multer({ dest: 'uploads/' });



router.get('/proveedores',proveedorControllerInstance.getProveedores);

router.get('/proveedores/:id',proveedorControllerInstance.getProveedorById);

router.post('/proveedores',proveedorControllerInstance.createProveedor);

router.post('/proveedores/upload',upload.single('file'),proveedorControllerInstance.uploadProveedores);

router.put('/proveedores/:id',proveedorControllerInstance.updateProveedor);

router.delete('/proveedores/:id',proveedorControllerInstance.deleteProveedor);

export default router;