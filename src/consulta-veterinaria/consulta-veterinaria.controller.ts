import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ConsultaVeterinariaService } from './consulta-veterinaria.service';
import { CreateConsultaVeterinariaDto } from './dto/create-consulta-veterinaria.dto';
import { UpdateConsultaVeterinariaDto } from './dto/update-consulta-veterinaria.dto';

@Controller('consulta-veterinaria')
export class ConsultaVeterinariaServiceController {
  constructor(private readonly ConsultaVeterinariaService: ConsultaVeterinariaService) {}

  @Post()
  create(@Body() createConsultaVeterinariaDto: CreateConsultaVeterinariaDto) {
    return this.ConsultaVeterinariaService.create(createConsultaVeterinariaDto);
  }

  @Get()
  findAll() {
    return this.ConsultaVeterinariaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ConsultaVeterinariaService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateConsultaVeterinariaDto: UpdateConsultaVeterinariaDto) {
    return this.ConsultaVeterinariaService.update(id, updateConsultaVeterinariaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ConsultaVeterinariaService.remove(id);
  }
}
