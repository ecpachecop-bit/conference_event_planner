import { configureStore } from '@reduxjs/toolkit';
import venue from './venueSlice.js';
import av from './avSlice.js';
import meals from './mealsSlice.js';
export default configureStore({ reducer: { venue, av, meals } });
