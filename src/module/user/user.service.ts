import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/createUser.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async createUser(userDto: CreateUserDto) {
    const user = await this.prisma.user.create({
      data: {
        email: userDto.email,
        passwordHash: await bcrypt.hash(userDto.password, 10),
      },
    });
    return {
      id: user.id,
      email: user.email,
    };
  }
}
