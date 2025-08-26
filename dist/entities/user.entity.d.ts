import { Task } from './task.entity';
export declare enum UserRole {
    ADMIN = "admin",
    USER = "user"
}
export declare class User {
    id: number;
    username: string;
    email: string;
    phone: string;
    password: string;
    role: UserRole;
    profileImage: string;
    tasks: Task[];
    createdAt: Date;
    updatedAt: Date;
}
