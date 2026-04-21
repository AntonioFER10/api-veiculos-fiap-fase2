import { Request, Response } from 'express';
import { VeiculoService } from '../services/VeiculoService';

const veiculoService = new VeiculoService();

export class VeiculoController {
    async criar(req: Request, res: Response) {
        try {
            const veiculo = await veiculoService.criar(req.body);
            res.status(201).json(veiculo);
        } catch (error: any) {
            res.status(400).json({ erro: error.message });
        }
    }

    async listarTodos(req: Request, res: Response) {
        try {
            const filtros = {
                marca: req.query.marca as string,
                ano: req.query.ano ? Number(req.query.ano) : undefined,
            };

            const veiculos = await veiculoService.listarTodos(filtros);
            res.status(200).json(veiculos);
        } catch (error: any) {
            res.status(500).json({ erro: "Erro interno do servidor." });
        }
    }

    async buscarPorId(req: Request, res: Response) {
        try {
            const veiculo = await veiculoService.buscarPorId(req.params.id as string);
            res.status(200).json(veiculo);
        } catch (error: any) {
            res.status(404).json({ erro: error.message });
        }
    }

    async atualizar(req: Request, res: Response) {
        try {
            const veiculo = await veiculoService.atualizar(req.params.id as string, req.body);
            res.status(200).json(veiculo);
        } catch (error: any) {
            res.status(400).json({ erro: error.message });
        }
    }

    async deletar(req: Request, res: Response) {
        try {
            await veiculoService.deletar(req.params.id as string);

            res.status(204).send();
        } catch (error: any) {
            res.status(404).json({ erro: error.message });
        }
    }
}