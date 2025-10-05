import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "orders",
  initialState: { list: [], loading: false, error: null },
  reducers: {
    setLoading: (s, a) => { s.loading = a.payload; },
    setError:   (s, a) => { s.error = a.payload; },
    setOrders:  (s, a) => { s.list = a.payload; },
    addOrder:   (s, a) => { s.list.unshift(a.payload); },
    updateOrder:(s, a) => {
      const i = s.list.findIndex(x => String(x.id) === String(a.payload.id));
      if (i !== -1) s.list[i] = a.payload;
    },
    removeOrder:(s, a) => { s.list = s.list.filter(x => String(x.id) !== String(a.payload)); },
  },
});

export const {
  setLoading, setError, setOrders,
  addOrder, updateOrder, removeOrder
} = slice.actions;

export default slice.reducer;
