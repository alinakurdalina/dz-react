import { createSlice } from '@reduxjs/toolkit';

// Временные данные постов
const initialPosts = [
  { userId: 1, id: 1, title: "Первый пост пользователя 1", body: "Содержание первого поста" },
  { userId: 1, id: 2, title: "Второй пост пользователя 1", body: "Содержание второго поста" },
  { userId: 2, id: 3, title: "Пост пользователя 2", body: "Содержание поста пользователя 2" },
  { userId: 3, id: 4, title: "Пост пользователя 3", body: "Содержание поста пользователя 3" },
];

const initialState = {
  posts: initialPosts,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {},
});

export default postsSlice.reducer;