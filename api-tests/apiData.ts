export interface PostRequestBody {
  userId: number;
  title: string;
  body: string;
}

export interface Post extends PostRequestBody {
  id: number;
}

export const apiTestData = {
  firstPost: {
    userId: 1,
    id: 1,
    title: 'sunt aut facere repellat provident occaecati excepturi optio reprehenderit',
    body: 'quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto',
  } satisfies Post,
  newPost: {
    userId: 1,
    title: 'A test post created with Playwright',
    body: 'This post is used to practice API testing.',
  } satisfies PostRequestBody,
  updatedPost: {
    userId: 1,
    id: 1,
    title: 'An updated test post',
    body: 'This post is used to practice a PUT request.',
  } satisfies Post,
  invalidPostIds: [101, 999],
};
