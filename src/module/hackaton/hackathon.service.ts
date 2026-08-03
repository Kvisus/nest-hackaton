import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateHackathonDto } from './dto/create-hackathon.dto';
import { Hackathon, HackathonStatus } from 'src/generated/prisma/client';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';

@Injectable()
export class HackathonService {
  constructor(private readonly prisma: PrismaService) {}

  async createHackathon(
    createHackathonDto: CreateHackathonDto,
  ): Promise<Hackathon> {
    const hackathon = await this.prisma.hackathon.create({
      data: {
        ...createHackathonDto,
      },
    });

    return hackathon;
  }

  async getAllHackathons(): Promise<Hackathon[]> {
    return this.prisma.hackathon.findMany();
  }

  async getHackathonById(id: string): Promise<Hackathon> {
    const hackathon = await this.prisma.hackathon.findUnique({
      where: { id },
    });
    if (!hackathon) {
      throw new NotFoundException('Hackathon not found');
    }
    return hackathon;
  }

  async closeHackathon(id: string): Promise<Hackathon | null> {
    try {
      const hackathon = await this.prisma.hackathon.update({
        where: { id },
        data: { status: HackathonStatus.CLOSED },
      });
      return hackathon;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Hackathon not found');
      }
      throw error;
    }
  }

  async openHackathon(id: string): Promise<Hackathon | null> {
    try {
      const hackathon = await this.prisma.hackathon.update({
        where: { id },
        data: { status: HackathonStatus.OPEN },
      });
      return hackathon;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Hackathon not found');
      }
      throw error;
    }
  }
}
