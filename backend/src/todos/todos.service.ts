import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { UserRole } from '../auth/entities/user.entity';
import { Todo } from './entities/todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepository: Repository<Todo>,
  ) {}

  async create(dto: CreateTodoDto, actor: AuthenticatedUser): Promise<Todo> {
    const todo = this.todoRepository.create({ ...dto, userId: actor.id });
    return this.todoRepository.save(todo);
  }

  async findAll(actor: AuthenticatedUser): Promise<Todo[]> {
    const where: FindOptionsWhere<Todo> = actor.role === UserRole.ADMIN ? {} : { userId: actor.id };
    return this.todoRepository.find({ where, order: { createdAt: 'DESC' } });
  }

  async findOne(id: number, actor: AuthenticatedUser): Promise<Todo> {
    const where: FindOptionsWhere<Todo> =
      actor.role === UserRole.ADMIN ? { id } : { id, userId: actor.id };
    const todo = await this.todoRepository.findOneBy(where);
    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  async update(id: number, dto: UpdateTodoDto, actor: AuthenticatedUser): Promise<Todo> {
    const todo = await this.findOne(id, actor);
    Object.assign(todo, dto);
    return this.todoRepository.save(todo);
  }

  async remove(id: number, actor: AuthenticatedUser): Promise<{ message: string }> {
    const todo = await this.findOne(id, actor);
    await this.todoRepository.remove(todo);
    return { message: 'Todo deleted successfully' };
  }
}
