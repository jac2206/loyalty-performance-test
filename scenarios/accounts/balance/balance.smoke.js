import { check } from 'k6';
import { login } from '../../../services/auth.service.js';
import { getBalance } from '../../../services/account.service.js';
import { users } from '../../../data/users.js';

export const options = {
  vus: 1,
  iterations: 1,
};

export default function () {

  const user = users[0];

  const loginRes = login(user);
  const token = loginRes.json('token');

  const res = getBalance(user, token);

  check(res, {
    'balance 200': (r) => r.status === 200,
  });
}