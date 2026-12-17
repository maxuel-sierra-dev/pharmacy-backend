
import { Router } from 'express';
import { clienteControllerInstance} from '../../container/cliente.container.js';

import multer from 'multer';

//const storage = multer.memoryStorage();
const upload = multer({ dest: 'uploads/' }); // para guardar en disco
//const upload = multer({ storage: storage });

const router = Router();



// rutas
router.get('/clientes/:id', controllerInstance.getCliente);
router.post('/clientes', controllerInstance.createCliente);
router.put('/clientes/:id', controllerInstance.updateCliente);
router.delete('/clientes/:id', controllerInstance.deleteCliente);

router.post('/clientes/upload', upload.single('file'),controllerInstance.uploadCliente);



export default router;