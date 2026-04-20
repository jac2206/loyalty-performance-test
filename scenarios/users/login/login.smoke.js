import { check } from 'k6';
import { login } from '../../../services/auth.service.js';
import { users } from '../../../data/users.js';

export const options = {
  vus: 1,
  iterations: 1,
};

export default function () {

  const res = login(users[0]);

  check(res, {
    'login 200': (r) => r.status === 200,
    'has token': (r) => r.json('token') !== undefined,
  });
}