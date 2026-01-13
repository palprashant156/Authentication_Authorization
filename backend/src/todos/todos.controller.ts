import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) { }

  @Post()
  @Roles(UserRole.USER, UserRole.ADMIN)
  create(@Body() createTodoDto: CreateTodoDto, @Request() req) {
    return this.todosService.create(createTodoDto, req.user);
  }

  @Get()
  @Roles(UserRole.USER, UserRole.ADMIN)
  findAll(@Request() req) {
    return this.todosService.findAll(req.user);
  }

  @Get(':id')
  @Roles(UserRole.USER, UserRole.ADMIN)
  findOne(@Param('id') id: string, @Request() req) {
    return this.todosService.findOne(+id, req.user);
  }

  @Patch(':id')
  @Roles(UserRole.USER, UserRole.ADMIN)
  update(@Param('id') id: string, @Body() updateTodoDto: UpdateTodoDto, @Request() req) {
    return this.todosService.update(+id, updateTodoDto, req.user);
  }

  @Delete(':id')
  @Roles(UserRole.USER, UserRole.ADMIN)
  remove(@Param('id') id: string, @Request() req) {
    return this.todosService.remove(+id, req.user);
  }
}
