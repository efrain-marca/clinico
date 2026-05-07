import { Body, Controller, Delete, ForbiddenException, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import type { Request } from 'express';
import { Roles } from 'src/auth/role.enum';

@Controller('users')
@UseGuards(AuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async create(@Req() request: Request, @Body() dto: CreateUserDto) {
    const user = request['user'];
    if (user.role !== Roles.Admin) {
      throw new ForbiddenException('Solo admin puede crear usuarios');
    }
    return this.usersService.create(dto);
  }

  @Get()
  async findAll(@Req() request: Request) {
    const user = request['user'];
    if (user.role !== Roles.Admin) {
      throw new ForbiddenException('Solo admin puede ver usuarios');
    }
    return this.usersService.findAll();
  }

  @Get(':id')
  async findOne(@Req() request: Request, @Param('id') id: string) {
    const user = request['user'];
    if (user.role !== Roles.Admin && user.sub !== id) {
      throw new ForbiddenException('Acceso denegado');
    }
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  async update(@Req() request: Request, @Param('id') id: string, @Body() dto: UpdateUserDto) {
    const user = request['user'];
    if (user.role !== Roles.Admin && user.sub !== id) {
      throw new ForbiddenException('Acceso denegado');
    }
    return this.usersService.update(id, dto);
  }

  @Delete(':id')
  async remove(@Req() request: Request, @Param('id') id: string) {
    const user = request['user'];
    if (user.role !== Roles.Admin && user.sub !== id) {
      throw new ForbiddenException('Acceso denegado');
    }
    return this.usersService.remove(id);
  }
}
