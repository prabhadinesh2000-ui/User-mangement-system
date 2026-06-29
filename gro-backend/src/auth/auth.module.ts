import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { ProfileModule } from 'src/profile/profile.module';
import { JwtStrategy } from './jwt.strategy';
import { PassportModule } from '@nestjs/passport';




@Module({
  imports: [
        PassportModule.register({ defaultStrategy: 'jwt' }),
      JwtModule.register({
      secret: process.env.JWT_SECRET ?? 'mySecretKey', // use .env in production
      signOptions: {
        expiresIn: '1h',
      },
    }),ProfileModule
  ],
  providers: [AuthService,JwtStrategy],
  controllers: [AuthController],
  exports: [JwtModule],
})
export class AuthModule {}
