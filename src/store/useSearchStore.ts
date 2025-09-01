
import { create } from 'zustand';

interface PostSearchState {
  page: number;
  searchInput: string;
  searchResult: string; 
  scrollY: number;
  rowsPerPage: number;

  setPage: (page: number) => void;
  setSearchInput: (value: string) => void;
  setSearchResult: (result: string) => void;
  setScrollY: (y: number) => void;
  setRowsPerPage: (rowsPerPage: number) => void;
  resetUI: () => void;
}

export const useSearchStore = create<PostSearchState>((set) => ({
  page: 0,
  searchInput: '',
  searchResult: '',
  scrollY: 0,
  rowsPerPage: 10,

  setPage: (page) => set({page}),
  setScrollY: (y) => set({scrollY: y}),
  setSearchInput: (value) => set({ searchInput: value }),
  setSearchResult: (result) => set({ searchResult: result }),
  setRowsPerPage: ((rowsPerPage) => set({rowsPerPage})),
  resetUI: () => set({ page: 0, searchInput: '', searchResult: '', scrollY: 0 }),
}));
