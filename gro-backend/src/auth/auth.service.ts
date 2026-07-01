import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { db } from '../database/database';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(email: string, password: string) {
    const [rows]: any = await db.query(`SELECT user_id, fullname, email, password, usertype,active_status FROM users WHERE email = ?`,[email]);

    if (rows.length === 0) {
      throw new UnauthorizedException('Invalid email or password');
    }
    console.log(rows,"rows");
     if (rows[0].active_status === 1) {
      throw new UnauthorizedException('Account Disabled');
    }

    const user = rows[0];

  const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    console.log(user,"user logged in");
    const payload = {
      userId: user.user_id,
      email: user.email,
      role: user.usertype,
    };

    const token = this.jwtService.sign(payload);

    return {
      access_token: token,
      user: {
        userId: user.user_id,
        fullName: user.fullname,
        email: user.email,
        role: user.usertype,
      },
    };
  }
}