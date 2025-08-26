import { UsersService } from './users.service';
import { UserRole } from '../entities/user.entity';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    findAll(page?: number, limit?: number): Promise<{
        users: import("../entities/user.entity").User[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    updateUser(id: number, updateData: any, req: any): Promise<import("../entities/user.entity").User | null>;
    deleteUser(id: number, req: any): Promise<{
        message: string;
    }>;
    assignRole(id: number, role: UserRole, req: any): Promise<{
        id: number;
        username: string;
        role: UserRole;
    }>;
}
