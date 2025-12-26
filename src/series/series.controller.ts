import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { SeriesService } from './series.service';
import { CreateSerieDto } from './dto/create-serie.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('series')
export class SeriesController {
  constructor(private readonly seriesService: SeriesService) {}

  // 🔓 PUBLICO
  @Get()
  findAll() {
    return this.seriesService.findAll();
  }

  // 🔒 PRIVADO
  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createSerieDto: CreateSerieDto) {
    return this.seriesService.create(createSerieDto);
  }
}
