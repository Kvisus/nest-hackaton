import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UserModule } from './module/user/user.module';
import { AuthModule } from './module/auth/auth.module';
import { HackatonModule } from './module/hackaton/hackathon.module';
import { TeamsModule } from './module/teams/teams.module';
import { ProjectModule } from './module/project/project.module';

@Module({
  imports: [
    PrismaModule,
    UserModule,
    AuthModule,
    HackatonModule,
    TeamsModule,
    ProjectModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
