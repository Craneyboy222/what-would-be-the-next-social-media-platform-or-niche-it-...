import request from 'supertest';
import app from '../../app';

describe('Database Integration Tests', () => {
  it('should create a new post and retrieve it', async () => {
    const userResponse = await request(app).post('/api/users').send({
      username: 'integUser',
      email: 'integ@example.com',
      password: 'integpass'
    });
    const userId = userResponse.body.id;

    const postResponse = await request(app).post('/api/posts').send({
      user_id: userId,
      content: 'This is a test post'
    });
    expect(postResponse.status).toBe(201);
    expect(postResponse.body).toHaveProperty('id');

    const fetchResponse = await request(app).get(`/api/posts/${postResponse.body.id}`);
    expect(fetchResponse.status).toBe(200);
    expect(fetchResponse.body.content).toBe('This is a test post');
  });

  it('should handle follow/unfollow', async () => {
    const followResponse = await request(app).post('/api/follows').send({
      follower_id: 1,
      followee_id: 2
    });
    expect(followResponse.status).toBe(201);

    const unfollowResponse = await request(app).delete(`/api/follows/${followResponse.body.id}`);
    expect(unfollowResponse.status).toBe(204);
  });
});