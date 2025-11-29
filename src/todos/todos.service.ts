import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto';
import { promises } from 'dns';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './todo.entity';
import { response } from 'express';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private todosRepository: Repository<Todo>,
  ) { }
  //create
  async create(createTodoDto: CreateTodoDto): Promise<Todo> {
    const todo = this.todosRepository.create({
      title: createTodoDto.title,
      description: createTodoDto.description || '',
      completed: false,
    });
    return this.todosRepository.save(todo);
  }

  //get all
  async findAll(): Promise<Todo[]> {
    return this.todosRepository.find();
  }

  //get one
  async findOne(id: number): Promise<Todo> {
    const todo = await this.todosRepository.findOne({ where: { id } });
    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }
    return todo;
  }


  //update
  async update(id: number, updateTodoDTO: UpdateTodoDto): Promise<Todo> {
    const todo = await this.findOne(id);
    if (updateTodoDTO.title !== undefined) {
      todo.title = updateTodoDTO.title;
    }
    if (updateTodoDTO.description !== undefined) {
      todo.description = updateTodoDTO.description;
    }
    if (updateTodoDTO.completed !== undefined) {
      todo.completed = updateTodoDTO.completed;
    }

    return this.todosRepository.save(todo);
  }

  //delete
  async remove(id: number): Promise<{message:string}> {
    const result = await this.todosRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }
    
  return { message: 'Todo deleted successfully' };
  }

}
