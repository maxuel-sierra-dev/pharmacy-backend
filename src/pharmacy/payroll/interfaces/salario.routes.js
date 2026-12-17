import { salarioControllerInstance} from '../../container/salario.container.js';

import { Router } from 'express';
import multer from 'multer';
;

const router = Router();

const upload = multer({ dest: 'uploads/' });


router.get('/salarios',salarioControllerInstance.getSalarios);

router.get('/salarios/:id',salarioControllerInstance.getSalarioById);

router.post('/salarios',salarioControllerInstance.createSalario);

router.post('/salarios/upload',upload.single('file'),salarioControllerInstance.uploadSalarios);

router.put('/salarios/:id',salarioControllerInstance.updateSalario);

router.delete('/salarios/:id',salarioControllerInstance.deleteSalario);

export default router;