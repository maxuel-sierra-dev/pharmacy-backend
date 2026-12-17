import { usuarioControllerInstance} from '../../container/usuario.container.js';
import { Router } from 'express';
import multer from 'multer';


const router = Router();
const upload = multer({ dest: 'uploads/' });


// GET
router.get('/usuarios', controllerInstance.getUsuarios);

router.get('/usuarios/:id', controllerInstance.getUsuarioById);

// POST
router.post('/usuarios', controllerInstance.createUsuario);

// LOGIN
router.post('/usuarios/login', controllerInstance.loginUsuario);

// UPLOAD
router.post('/usuarios/upload',upload.single('file'),controllerInstance.uploadUsuarios);

// PUT
router.put('/usuarios/:id', controllerInstance.updateUsuario);

// DELETE
router.delete('/usuarios/:id', controllerInstance.deleteUsuario);

export default router;