import http from 'k6/http';
import { config } from '../config/env.js';
export function login(user) {

  return http.post(
    `${config.BASE_URL}/loyalty/v1/users/login`,
    JSON.stringify({
      email: user.email,
      password: user.password,
    }),
    {
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );
}