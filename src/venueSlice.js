import { createSlice } from '@reduxjs/toolkit';
import { illustration } from './illustrations.js';
const venueSlice = createSlice({
  name: 'venue',
  initialState: [
    { name: 'Conference Room (Capacity:15)', cost: 3500, quantity: 0, img: illustration('room') },
    { name: 'Auditorium Hall (Capacity:200)', cost: 5500, quantity: 0, limit: 3, img: illustration('auditorium') },
    { name: 'Presentation Room (Capacity:50)', cost: 700, quantity: 0, img: illustration('presentation') },
    { name: 'Large Meeting Room (Capacity:10)', cost: 900, quantity: 0, img: illustration('room') },
    { name: 'Small Meeting Room (Capacity:5)', cost: 1100, quantity: 0, img: illustration('room') },
  ],
  reducers: {
    incrementQuantity(state, { payload }) {
      const item = state[payload];
      if (item && (!item.limit || item.quantity < item.limit)) item.quantity += 1;
    },
    decrementQuantity(state, { payload }) { if (state[payload]?.quantity > 0) state[payload].quantity -= 1; },
  },
});
export const { incrementQuantity, decrementQuantity } = venueSlice.actions;
export default venueSlice.reducer;
