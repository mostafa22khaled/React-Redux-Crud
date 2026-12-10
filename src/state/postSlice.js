import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
const initialState = {
  records: [],
  loading: true,
  inserting: false,
  error: null,
};
export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async (_, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      const response = await fetch(
        "http://localhost:8000/posts",
      );
      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
export const deletePost = createAsyncThunk(
  "posts/deletePost",
  async (id, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      const response = await fetch(
        `http://localhost:8000/posts/${id}`,
        {
          method: "DELETE",
        },
      );
      if (!response.ok) {
        throw new Error("Failed to delete post");
      }
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
 export const insertPost = createAsyncThunk(
  "posts/insertPost",
  async (post, thunkAPI) => {
    const { rejectWithValue, getState } = thunkAPI;
    const { auth } = getState();
    const postToInsert = auth.currentUser
      ? { ...post, userId: auth.currentUser.id }
      : post;

    try {
      const response = await fetch(
        "http://localhost:8000/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(postToInsert),
        }
      );
      if (!response.ok) {
        throw new Error("Failed to insert post");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},
  extraReducers: {
    //fetch posts

    [fetchPosts.pending]: (state) => {
      state.loading = true;
      state.error = null;
    },
    [fetchPosts.fulfilled]: (state, action) => {
      state.loading = false;
      state.records = action.payload;
    },
    [fetchPosts.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    //delete post
    [deletePost.pending]: (state) => {
      state.loading = true;
      state.error = null;
    },
    [deletePost.fulfilled]: (state, action) => {
      state.loading = false;
      state.records = state.records.filter((post) => post.id !== action.payload);
    },
    [deletePost.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },  

    //insert post
    [insertPost.pending]: (state) => {
      state.inserting = true;
      state.error = null;
    },
    [insertPost.fulfilled]: (state, action) => {
      state.inserting = false;
      state.records.push(action.payload);
    },
    [insertPost.rejected]: (state, action) => {
      state.inserting = false;
      state.error = action.payload;
    },
  },
});

export default postSlice.reducer;
