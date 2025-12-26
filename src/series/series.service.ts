import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Serie } from './serie.entity';

@Injectable()
export class SeriesService {
  constructor(
    @InjectRepository(Serie)
    private serieRepo: Repository<Serie>,
  ) {}

  findAll() {
    return this.serieRepo.find({ relations: ['episodios'] });
  }

  create(data: Partial<Serie>) {
    const serie = this.serieRepo.create(data);
    return this.serieRepo.save(serie);
  }
}
