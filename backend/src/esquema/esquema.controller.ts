import { Body, Controller, Delete, Get, Param, Post, Put, Req } from '@nestjs/common';
import { EsquemaService } from './esquema.service';
import { EsquemaDto } from './dto/esquema.dto';

@Controller('esquema')
export class EsquemaController {
    constructor(
        private readonly esquemaService: EsquemaService,
    ) {}

    @Post()
    async create(@Body() dto: EsquemaDto) {
        return this.esquemaService.create(dto);
    }

    @Get()
    async findAll() {
        return this.esquemaService.findAll();
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() dto: EsquemaDto){
        return this.esquemaService.update(id, dto);
    }

    @Delete(':id')
    async delete(@Param('id') id: string){
        return this.esquemaService.delete(id);
    }

}
