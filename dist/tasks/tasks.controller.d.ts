import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksController {
    private tasksService;
    constructor(tasksService: TasksService);
    create(createTaskDto: CreateTaskDto, req: any, file?: Express.Multer.File): Promise<import("../entities/task.entity").Task>;
    findAll(req: any, page?: number, limit?: number): Promise<{
        tasks: import("../entities/task.entity").Task[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findOne(id: number, req: any): Promise<import("../entities/task.entity").Task>;
    update(id: number, updateTaskDto: UpdateTaskDto, req: any, file?: Express.Multer.File): Promise<import("../entities/task.entity").Task>;
    remove(id: number, req: any): Promise<{
        message: string;
    }>;
}
