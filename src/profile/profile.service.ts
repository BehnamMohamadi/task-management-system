// src/profile/profile.service.ts
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async getProfile(userId: number) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      select: [
        'id',
        'username',
        'email',
        'phone',
        'profileImage',
        'role',
        'createdAt',
        'updatedAt',
      ],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async updateProfile(userId: number, updateData: Partial<User>) {
    const user = await this.userRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Remove username from updateData as it cannot be changed
    delete updateData.username;
    delete updateData.password; // Handle password separately if needed
    delete updateData.role; // Users cannot change their own role

    await this.userRepository.update(userId, updateData);

    return this.userRepository.findOne({
      where: { id: userId },
      select: [
        'id',
        'username',
        'email',
        'phone',
        'profileImage',
        'role',
        'updatedAt',
      ],
    });
  }

  async uploadProfileImage(userId: number, filename: string) {
    const user = await this.userRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Remove old profile image if exists
    if (user.profileImage) {
      const oldImagePath = path.join(
        process.env.UPLOAD_DEST,
        user.profileImage,
      );
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }

    user.profileImage = filename;
    await this.userRepository.save(user);

    return {
      profileImage: filename,
      message: 'Profile image updated successfully',
    };
  }
}
