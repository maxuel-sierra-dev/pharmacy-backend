import { reporteControllerInstance} from '../../container/reporte.container.js';
import { Router } from 'express';



const router = Router();


router.get('/reportes',controllerInstance.getReportes);


router.get('/reportes/:id',controllerInstance.getReporteByMedicamento);


export default router;