import { Repository } from 'typeorm';
import { Task } from '../entities/task.entity';
import { User } from '../entities/user.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksService {
    private taskRepository;
    constructor(taskRepository: Repository<Task>);
    create(createTaskDto: CreateTaskDto, user: User, filename?: string): Promise<Task>;
    findAll(userId: number, page?: number, limit?: number): Promise<{
        tasks: Task[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findOne(id: number, userId: number): Promise<Task>;
    update(id: number, updateTaskDto: UpdateTaskDto, userId: number, filename?: string): Promise<Task>;
    remove(id: number, userId: number): Promise<{
        message: string;
    }>;
}
