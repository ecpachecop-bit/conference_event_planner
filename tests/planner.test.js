import test from 'node:test';
import assert from 'node:assert/strict';
import { configureStore } from '@reduxjs/toolkit';
import venue, { incrementQuantity, decrementQuantity } from '../src/venueSlice.js';
import av, { incrementAvQuantity, decrementAvQuantity } from '../src/avSlice.js';
import meals, { toggleMealSelection } from '../src/mealsSlice.js';
import { calculateCosts, selectedItems, normalizePeople } from '../src/calculations.js';
const makeStore = () => configureStore({ reducer: { venue, av, meals } });
test('Empty estimate is zero and has no rows', () => {
  const s = makeStore().getState();
  assert.deepEqual(calculateCosts(s.venue, s.av, s.meals, 1), { venue: 0, av: 0, meals: 0 });
  assert.deepEqual(selectedItems(s.venue, s.av, s.meals, 1), []);
});
test('Auditoriums stop at three; quantities never become negative', () => {
  const store = makeStore();
  for (let i = 0; i < 8; i++) store.dispatch(incrementQuantity(1));
  assert.equal(store.getState().venue[1].quantity, 3);
  for (let i = 0; i < 8; i++) store.dispatch(decrementQuantity(1));
  store.dispatch(decrementAvQuantity(0));
  assert.equal(store.getState().venue[1].quantity, 0);
  assert.equal(store.getState().av[0].quantity, 0);
});
test('Mixed event totals 2995, and meal quantities update and deselect', () => {
  const store = makeStore();
  for (let i = 0; i < 2; i++) { store.dispatch(incrementQuantity(2)); store.dispatch(incrementAvQuantity(0)); }
  store.dispatch(incrementAvQuantity(2)); store.dispatch(toggleMealSelection(0)); store.dispatch(toggleMealSelection(2));
  const s = store.getState();
  assert.deepEqual(calculateCosts(s.venue, s.av, s.meals, 10), { venue: 1400, av: 445, meals: 1150 });
  const rows = selectedItems(s.venue, s.av, s.meals, 10);
  assert.equal(rows.length, 5);
  assert.equal(rows.reduce((sum, row) => sum + row.cost * row.quantity, 0), 2995);
  assert.equal(calculateCosts(s.venue, s.av, s.meals, 20).meals, 2300);
  store.dispatch(toggleMealSelection(0));
  assert.equal(calculateCosts(s.venue, s.av, store.getState().meals, 10).meals, 650);
});
test('Invalid guest counts normalize to one', () => {
  for (const value of ['', 0, -3, 'abc', NaN, Infinity, 2.5]) assert.equal(normalizePeople(value), 1);
  assert.equal(normalizePeople('25'), 25);
});
