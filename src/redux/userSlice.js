import { createSlice } from "@reduxjs/toolkit";
import { userList } from "../Data";

const userSlice = createSlice({
  name: "users",
  initialState: userList,
  reducers: {
    addUser: (state, action) => {
      state.push(action.payload);
    },
    removeUser: (state, action) => {
      return state.filter((u) => String(u.id) !== String(action.payload));
    },
    updateUser: (state, action) => {
      return state.map((user) =>
        String(user.id) === String(action.payload.id) ? action.payload : user
      );
    },
  },
});

export const { addUser, removeUser, updateUser } = userSlice.actions;
export default userSlice.reducer;
