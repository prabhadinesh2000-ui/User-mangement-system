import { AuthService } from './auth.service';
import { Controller, Post, Body } from '@nestjs/common';

class LoginDto {
  email: string;
  password: string;
}

@Controller('auth')
export class AuthController {

  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() body: LoginDto) {
    return this.authService.login(body.email, body.password);
    // returns: { access_token: "eyJ...", user: { id, email } }
  }
}
