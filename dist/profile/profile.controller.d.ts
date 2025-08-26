import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
export declare class ProfileService {
    private userRepository;
    constructor(userRepository: Repository<User>);
    getProfile(userId: number): Promise<User>;
    updateProfile(userId: number, updateData: Partial<User>): Promise<User | null>;
    uploadProfileImage(userId: number, filename: string): Promise<{
        profileImage: string;
        message: string;
    }>;
}
