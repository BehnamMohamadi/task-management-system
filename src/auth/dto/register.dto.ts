// src/auth/dto/register.dto.ts
import {
  IsEmail,
  IsString,
  MinLength,
  Matches,
  IsPhoneNumber,
} from 'class-validator';

export class RegisterDto {
  @IsString()
  username: string;

  @IsEmail()
  email: string;

  @IsPhoneNumber('IR') // Iranian phone numbers
  phone: string;

  @IsString()
  @MinLength(8)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])/, {
    message:
      'Password must contain at least one uppercase and one lowercase letter',
  })
  password: string;
}
