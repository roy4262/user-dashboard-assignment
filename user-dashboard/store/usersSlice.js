import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Base API for ReqRes
const API_BASE = "https://reqres.in/api";

// Helpers: favorites persistence in localStorage (bonus feature)
const loadFavorites = () => {
  try {
    const raw = localStorage.getItem("favorites");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveFavorites = (favorites) => {
  try {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  } catch {
    // Swallow errors (e.g., private mode)
  }
};

// Thunk: fetch paginated users
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async ({ page = 1, per_page = 6, delay = 0 }, { rejectWithValue }) => {
    try {
      const url = new URL(`${API_BASE}/users`);
      url.searchParams.set("page", page);
      url.searchParams.set("per_page", per_page);
      if (delay) url.searchParams.set("delay", delay);

      const res = await fetch(url, {
        headers: { "x-api-key": "reqres-free-v1" },
      });

      if (!res.ok) throw new Error("Failed to fetch users");
      const data = await res.json();
      // API returns: {page, per_page, total, total_pages, data: [...]}
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Unknown error");
    }
  }
);

// Thunk: fetch a single user by id
export const fetchUserById = createAsyncThunk(
  "users/fetchUserById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_BASE}/users/${id}`, {
        headers: { "x-api-key": "reqres-free-v1" },
      });
      if (!res.ok) throw new Error("Failed to fetch user");
      const data = await res.json();
      // API returns: { data: { ...user } }
      return data.data;
    } catch (err) {
      return rejectWithValue(err.message || "Unknown error");
    }
  }
);

const initialState = {
  list: [],
  page: 1,
  per_page: 6,
  total: 0,
  total_pages: 0,
  loading: false,
  error: null,
  selectedUser: null,
  favorites: loadFavorites(), // array of user ids
  theme: "light",
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setPage(state, action) {
      state.page = action.payload;
    },
    setSelectedUser(state, action) {
      state.selectedUser = action.payload; // user object or null
    },
    toggleFavorite(state, action) {
      const id = action.payload;
      if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter((x) => x !== id);
      } else {
        state.favorites.push(id);
      }
      saveFavorites(state.favorites);
    },
    setTheme(state, action) {
      state.theme = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        const { data, page, per_page, total, total_pages } = action.payload;
        state.loading = false;
        state.list = data;
        state.page = page;
        state.per_page = per_page;
        state.total = total;
        state.total_pages = total_pages;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load users";
      })
      .addCase(fetchUserById.pending, (state) => {
        state.error = null;
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.selectedUser = action.payload;
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.error = action.payload || "Failed to load user";
      });
  },
});

export const { setPage, setSelectedUser, toggleFavorite, setTheme } =
  usersSlice.actions;
export default usersSlice.reducer;
