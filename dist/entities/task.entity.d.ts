import { User } from './user.entity';
export declare class Task {
    id: number;
    name: string;
    description: string;
    attachment: string;
    user: User;
    createdAt: Date;
    updatedAt: Date;
}
