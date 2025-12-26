import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { EpisodiosService } from './episodios.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('episodios')
export class EpisodiosController {
  constructor(private service: EpisodiosService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }
}
