import { Repository } from 'typeorm';
import { User, UserRole } from '../entities/user.entity';
export declare class UsersService {
    private userRepository;
    constructor(userRepository: Repository<User>);
    findAll(page?: number, limit?: number): Promise<{
        users: User[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    updateUser(id: number, updateData: Partial<User>, requestingUser: User): Promise<User | null>;
    deleteUser(id: number, requestingUser: User): Promise<{
        message: string;
    }>;
    assignRole(userId: number, role: UserRole, requestingUser: User): Promise<{
        id: number;
        username: string;
        role: UserRole;
    }>;
}
