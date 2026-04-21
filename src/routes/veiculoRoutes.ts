import { Router } from 'express';
import { VeiculoController } from '../controllers/VeiculoController';

const router = Router();
const veiculoController = new VeiculoController();

router.post('/', veiculoController.criar.bind(veiculoController));
router.get('/', veiculoController.listarTodos.bind(veiculoController));
router.get('/:id', veiculoController.buscarPorId.bind(veiculoController));
router.put('/:id', veiculoController.atualizar.bind(veiculoController));
router.delete('/:id', veiculoController.deletar.bind(veiculoController));

export default router;