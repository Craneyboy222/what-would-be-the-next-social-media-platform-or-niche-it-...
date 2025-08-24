import nock from 'nock';

export const testApi = () => {
  nock('http://localhost:3000')
    .persist()
    .get('/api/users')
    .reply(200, [{ id: 1, username: 'testuser', email: 'testuser@example.com' }])
    .post('/api/users')
    .reply(201, { id: 2, username: 'newuser', email: 'newuser@example.com' });
};