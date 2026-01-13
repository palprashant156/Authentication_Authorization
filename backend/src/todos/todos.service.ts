import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './entities/todo.entity';
import { User } from '../users/user.entity';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private todosRepository: Repository<Todo>,
  ) { }

  create(createTodoDto: CreateTodoDto, user: User) {
    const todo = this.todosRepository.create({ ...createTodoDto, user });
    return this.todosRepository.save(todo);
  }

  findAll(user: User) {
    return this.todosRepository.find({ where: { user: { id: user.id } } });
  }

  findOne(id: number, user: User) {
    return this.todosRepository.findOne({ where: { id, user: { id: user.id } } });
  }

  async update(id: number, updateTodoDto: UpdateTodoDto, user: User) {
    if (Object.keys(updateTodoDto).length === 0) {
      return this.findOne(id, user);
    }
    await this.todosRepository.update({ id, user: { id: user.id } }, updateTodoDto);
    return this.findOne(id, user);
  }

  remove(id: number, user: User) {
    return this.todosRepository.delete({ id, user: { id: user.id } });
  }
}
