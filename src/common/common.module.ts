import { Module } from '@nestjs/common';
import { RolesGuard } from 'src/common/guards/roles.guard';

@Module({
  providers: [RolesGuard],
  exports: [RolesGuard],
})
export class CommonModule {}
