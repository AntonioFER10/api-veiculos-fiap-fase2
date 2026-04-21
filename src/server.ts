import express, { Request, Response } from 'express';
import veiculoRoutes from './routes/veiculoRoutes';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/veiculos', veiculoRoutes);

app.get('/ping', (req: Request, res: Response) => {
    res.json({ message: 'Servidor rodando e pronto para o CRUD!' });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});