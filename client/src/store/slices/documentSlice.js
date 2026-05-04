import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  documents: [],
  currentDocument: null,
  loading: false,
  error: null,
  searchQuery: '',
  filterType: 'all',
};

const documentSlice = createSlice({
  name: 'document',
  initialState,
  reducers: {
    setDocuments: (state, action) => {
      state.documents = action.payload;
    },
    setCurrentDocument: (state, action) => {
      state.currentDocument = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setFilterType: (state, action) => {
      state.filterType = action.payload;
    },
    addDocument: (state, action) => {
      state.documents.unshift(action.payload);
    },
    updateDocument: (state, action) => {
      const index = state.documents.findIndex(doc => doc.id === action.payload.id);
      if (index !== -1) {
        state.documents[index] = action.payload;
      }
      if (state.currentDocument?.id === action.payload.id) {
        state.currentDocument = action.payload;
      }
    },
    removeDocument: (state, action) => {
      state.documents = state.documents.filter(doc => doc.id !== action.payload);
      if (state.currentDocument?.id === action.payload) {
        state.currentDocument = null;
      }
    }
  },
});

export const { 
  setDocuments, setCurrentDocument, setLoading, setError, 
  setSearchQuery, setFilterType, addDocument, updateDocument, removeDocument 
} = documentSlice.actions;

export default documentSlice.reducer;
