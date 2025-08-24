import { execSync } from 'child_process';

beforeAll(() => {
  execSync('npm run db:reset');
});

afterAll(() => {
  execSync('npm run db:teardown');
});