import { Body, Controller, Delete, Get, Post, Put, UseGuards } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileservice: ProfileService) {}

  @Get('userList')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  userList() {
    return this.profileservice.userList();
  }

  @Post('editUser')
  @Roles('Admin')
  @UseGuards(JwtAuthGuard, RolesGuard)
  editUser(@Body() body: any) {
    return this.profileservice.editUser(body);
  }

  @Post('AddUser')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  AddUser(@Body() body: any) {
    return this.profileservice.AddUser(body);
  }

  @Post('deleteUser')
  @UseGuards(JwtAuthGuard)
  @Roles('Admin')
  deleteUser(@Body() body: any) {
    return this.profileservice.deleteUser(body);
  }

}