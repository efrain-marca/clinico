import { Body, Controller, Delete, Get, Param, Post, Put, Req} from '@nestjs/common';
import { AlmacenService } from './almacen.service';
import { AlmacenDto } from './dto/almacen.dto';

@Controller('almacen')
export class AlmacenController {
    constructor(
        private readonly almacenService: AlmacenService,
    ) {}

    @Post()
    async create(@Body() dto: AlmacenDto) {
        return this.almacenService.create(dto);
    }

    @Get()
    async findAll() {
        return this.almacenService.findAll();
    }
    
    @Put(':id')
    async update(@Param('id') id: string, @Body() dto: AlmacenDto) {
        return this.almacenService.update(id, dto);
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
        return this.almacenService.delete(id);
    }
}

