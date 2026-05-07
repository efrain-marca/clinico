import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { RegistroDto } from './dto/registro.dto';
import { RefistrovacunaService } from './refistrovacuna.service';

@Controller('registrovacuna')
export class RefistrovacunaController {
    constructor(
        private readonly refistrovacunaService: RefistrovacunaService,
    ){}

    @Post()
    async create(@Body() dto: RegistroDto) {
        return this.refistrovacunaService.create(dto);
    }

    @Get()
    async findAll() {
        return this.refistrovacunaService.findAll();
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() dto: RegistroDto) {
        return this.refistrovacunaService.update(id, dto);
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
        return this.refistrovacunaService.delete(id);
    }
}