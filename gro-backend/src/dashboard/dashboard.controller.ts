
import {  Controller, Delete, Get, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';



@Controller('dashboard')
export class DashboardController {

    constructor(private  dashboardService: DashboardService) {}


@Get('stats')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('Admin')
stats() {
    return this.dashboardService.stats();
}

@Get('recentPosts')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('Admin')
recentPosts() {
    return this.dashboardService.recentPosts();
}

@Get('recentUsers')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('Admin')
recentUsers() {
    return this.dashboardService.recentUsers();
}
@Get('weekly-posts')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('Admin')
weeklyPosts() {
    return this.dashboardService.weeklyPosts();
}
}
