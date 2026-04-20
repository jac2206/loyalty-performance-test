import http from 'k6/http';
import { config } from '../config/env.js';

export function getBalance(user, token) {

  return http.get(
    `${config.BASE_URL}/loyalty/v1/accounts/balance/${user.documentType}/${user.documentNumber}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
}