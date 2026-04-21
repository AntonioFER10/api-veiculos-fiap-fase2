import { prisma } from '../prisma';

export interface CreateVeiculoDTO {
    placa: string;
    marca: string;
    modelo: string;
    ano: number;
    cor: string;
}

export class VeiculoService {
    private validarPlaca(placa: string) {
        const regexPlaca = /^[a-zA-Z]{3}-?[0-9][a-zA-Z0-9][0-9]{2}$/;
        if (!regexPlaca.test(placa)) {
            throw new Error("Formato de placa inválido.");
        }
    }

    private validarAno(ano: number) {
        const anoAtual = new Date().getFullYear();
        if (ano < 1886 || ano > anoAtual + 1) {
            throw new Error(`Ano inválido. Deve ser entre 1886 e ${anoAtual + 1}.`);
        }
    }

    async criar(data: CreateVeiculoDTO) {
        this.validarPlaca(data.placa);
        this.validarAno(data.ano);

        const placaFormatada = data.placa.toUpperCase().replace('-', '');

        const veiculoExistente = await prisma.veiculo.findUnique({
            where: { placa: placaFormatada },
        });

        if (veiculoExistente) {
            throw new Error("Já existe um veículo cadastrado com esta placa.");
        }

        return await prisma.veiculo.create({
            data: { ...data, placa: placaFormatada },
        });
    }

    async listarTodos(filtros?: { marca?: string; ano?: number }) {
        return await prisma.veiculo.findMany({
            where: {
                marca: filtros?.marca ? { contains: filtros.marca, mode: 'insensitive' } : undefined,
                ano: filtros?.ano ? Number(filtros.ano) : undefined,
            },
            orderBy: { createdAt: 'desc' }
        });
    }

    async buscarPorId(id: string) {
        const veiculo = await prisma.veiculo.findUnique({ where: { id } });
        if (!veiculo) throw new Error("Veículo não encontrado.");
        return veiculo;
    }

    async atualizar(id: string, data: Partial<CreateVeiculoDTO>) {
        await this.buscarPorId(id);

        if (data.placa) {
            this.validarPlaca(data.placa);
            data.placa = data.placa.toUpperCase().replace('-', '');
        }
        if (data.ano) this.validarAno(data.ano);

        return await prisma.veiculo.update({
            where: { id },
            data,
        });
    }

    async deletar(id: string) {
        await this.buscarPorId(id);
        return await prisma.veiculo.delete({ where: { id } });
    }
}