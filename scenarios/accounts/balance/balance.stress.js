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
    { duration: '20s', target: 20 },
    { duration: '40s', target: 50 },
    { duration: '40s', target: 100 },
    { duration: '40s', target: 200 },
    { duration: '20s', target: 0 },
  ],
};

export default function () {

//  const user = users[__VU % users.length]; // si tengo varios usuarios de prueba, los asigno de forma cíclica a cada VU se rota
  const user = users[0];

  const loginRes = login(user);
  const token = loginRes.json('token');

  const res = getBalance(user, token);

  check(res, {
    'balance ok': (r) => r.status === 200,
  });

  sleep(1);
}