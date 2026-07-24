import { configureStore, createSlice } from '@reduxjs/toolkit';

const repoSlice = createSlice({
  name: 'repos',
  initialState: {
    list: [
      { id: '1', name: 'codeforge-core', stars: 342, forks: 89, lang: 'TypeScript' },
      { id: '2', name: 'neural-code-reviewer', stars: 198, forks: 42, lang: 'Python' }
    ],
    activeRepo: null
  },
  reducers: {
    setRepos: (state, action) => { state.list = action.payload; },
    setActiveRepo: (state, action) => { state.activeRepo = action.payload; }
  }
});

export const { setRepos, setActiveRepo } = repoSlice.actions;

export const store = configureStore({
  reducer: {
    repos: repoSlice.reducer
  }
});
