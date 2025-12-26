import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Episodio } from './episodio.entity';
import { CreateEpisodioDto } from './dto/create-episodio.dto';
import { Serie } from '../series/serie.entity';

@Injectable()
export class EpisodiosService {
  constructor(
    @InjectRepository(Episodio)
    private readonly episodioRepository: Repository<Episodio>,

    @InjectRepository(Serie)
    private readonly serieRepository: Repository<Serie>,
  ) {}

  async create(createEpisodioDto: CreateEpisodioDto) {
    const serie = await this.serieRepository.findOne({
      where: { id: createEpisodioDto.serieId },
    });

    if (!serie) {
      throw new NotFoundException('Serie no encontrada');
    }

    const episodio = this.episodioRepository.create({
      titulo: createEpisodioDto.titulo,
      duracion: createEpisodioDto.duracion,
      numeroCapitulo: createEpisodioDto.numeroCapitulo,
      serie: serie,
    });

    return this.episodioRepository.save(episodio);
  }

  findAll() {
    return this.episodioRepository.find({
      relations: ['serie'],
    });
  }
}
