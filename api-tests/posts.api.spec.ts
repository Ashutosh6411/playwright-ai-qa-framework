import { test, expect } from '@playwright/test';
import { apiTestData, type Post } from './apiData';

test.describe('JSONPlaceholder posts API', () => {
  test('GET /posts returns a list of posts', async ({ request }) => {
    const response = await request.get('/posts');
    const posts = (await response.json()) as Post[];

    expect(response.status()).toBe(200);
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toMatchObject(apiTestData.firstPost);
  });

  test('GET /posts/1 returns the first post', async ({ request }) => {
    const response = await request.get('/posts/1');
    const post = (await response.json()) as Post;

    expect(response.status()).toBe(200);
    expect(post.id).toBe(apiTestData.firstPost.id);
    expect(post.title).toBe(apiTestData.firstPost.title);
  });

  test('POST /posts returns the submitted post with a new ID', async ({ request }) => {
    const response = await request.post('/posts', {
      data: apiTestData.newPost,
    });
    const createdPost = (await response.json()) as Post;

    expect(response.status()).toBe(201);
    expect(createdPost).toMatchObject(apiTestData.newPost);
    expect(createdPost.id).toBe(101);
  });

  test('PUT /posts/1 returns the updated post data', async ({ request }) => {
    const response = await request.put('/posts/1', {
      data: apiTestData.updatedPost,
    });
    const updatedPost = (await response.json()) as Post;

    expect(response.status()).toBe(200);
    expect(updatedPost).toMatchObject(apiTestData.updatedPost);
  });

  test('DELETE /posts/1 returns an empty object', async ({ request }) => {
    const response = await request.delete('/posts/1');
    const responseBody = await response.json();

    expect(response.status()).toBe(200);
    expect(responseBody).toEqual({});
  });

  for (const postId of apiTestData.invalidPostIds) {
    test(`GET /posts/${postId} returns 404 for an unknown ID`, async ({ request }) => {
      const response = await request.get(`/posts/${postId}`);

      expect(response.status()).toBe(404);
    });
  }
});
