
import { Body, Controller, Delete, Get, Post, Put, UseGuards } from '@nestjs/common';

import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PostService } from './post.service';

@Controller('post')
export class PostController {

constructor(private readonly postservice: PostService) {}

  @Get('viewpost')
  @UseGuards(JwtAuthGuard, RolesGuard)
  userList() {
    return this.postservice.ViewPost();
  }
   @Post('addPost')
  @UseGuards(JwtAuthGuard)
  addPost(@Body() body: any) {

    return this.postservice.addPost(body);

  }

  @Post('toggleLike')
  @UseGuards(JwtAuthGuard)
  toggleLike(@Body() body: any) {

    return this.postservice.toggleLike(body);

  }

  @Post('addcomment')
  @UseGuards(JwtAuthGuard)
  addcomment(@Body() body: any) {

    return this.postservice.addcomment(body);

  }

  @Post('deletePost')
  @UseGuards(JwtAuthGuard)
  async deletePost(@Body() body: any) {
  return this.postservice.deletePost(body);
}
  

}
