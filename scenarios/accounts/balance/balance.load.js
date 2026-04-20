import { check, sleep } from 'k6';
import { basethresholds } from '../../../config/base.config.js';
import { users } from '../../../data/users.js';
import { login } from '../../../services/auth.service.js';
import { getBalance } from '../../../services/account.service.js';

export const options = {

  thresholds: {
    ...basethresholds,
  },

  stages: [
    { duration: '20s', target: 10 },
    { duration: '1m', target: 10 },

    { duration: '20s', target: 30 },
    { duration: '1m', target: 30 },

    { duration: '20s', target: 0 },
  ],
};

export default function () {

//   const user = users[__VU % users.length]; // si tengo varios usuarios de prueba, los asigno de forma cíclica a cada VU se rota
  const user = users[0];

  const loginRes = login(user);
  const token = loginRes.json('token');

  const res = getBalance(user, token);

  check(res, {
    'balance ok': (r) => r.status === 200,
  });

  sleep(1);
}