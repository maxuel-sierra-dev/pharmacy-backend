import { medicamentoControllerInstance} from '../../container/medicamento.container.js';
import { Router } from 'express';
import multer from 'multer';



const router = Router();

const upload = multer({ dest: 'uploads/' });

// GET
router.get('/medicamentos',ControllerInstance.getMedicamentos);

router.get('/medicamentos/:id',controllerInstance.getMedicamentoById);

// POST
router.post('/medicamentos',controllerInstance.createMedicamento);

// UPLOAD CSV
router.post('/medicamentos/upload',upload.single('file'),controllerInstance.uploadMedicamentos);

// PUT
router.put('/medicamentos/:id',controllerInstance.updateMedicamento);

// DELETE
router.delete('/medicamentos/:id', controllerInstance.deleteMedicamento);

export default router;