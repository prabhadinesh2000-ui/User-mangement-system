import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
    //   jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),  /bearer token
     jwtFromRequest: ExtractJwt.fromExtractors([
        (request) => request?.headers['auth-token'],
      ]),
      

//     jwtFromRequest: ExtractJwt.fromExtractors([
//   (request) => request?.cookies?.access_token,
// ]),
      ignoreExpiration: false,
      secretOrKey: 'mySecretKey', // Must match JwtModule.register()
    });
  }

  async validate(payload: any) {
    // return payload;
     return {
    userId: payload.userId,
    email: payload.email,
    role: payload.role,
  };
  }
}