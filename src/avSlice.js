import { createSlice } from '@reduxjs/toolkit';
import { illustration } from './illustrations.js';
const avSlice = createSlice({
  name: 'av',
  initialState: [
    { name: 'Projectors', cost: 200, quantity: 0, img: illustration('projector') },
    { name: 'Speaker', cost: 35, quantity: 0, img: illustration('speaker') },
    { name: 'Microphones', cost: 45, quantity: 0, img: illustration('microphone') },
    { name: 'Whiteboards', cost: 80, quantity: 0, img: illustration('whiteboard') },
    { name: 'Signage', cost: 80, quantity: 0, img: illustration('signage') },
  ],
  reducers: {
    incrementAvQuantity(state, { payload }) { if (state[payload]) state[payload].quantity += 1; },
    decrementAvQuantity(state, { payload }) { if (state[payload]?.quantity > 0) state[payload].quantity -= 1; },
  },
});
export const { incrementAvQuantity, decrementAvQuantity } = avSlice.actions;
export default avSlice.reducer;
