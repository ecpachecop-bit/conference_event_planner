import { useState } from 'react';
import PropTypes from 'prop-types';
import { useSelector, useDispatch } from 'react-redux';
import { incrementQuantity, decrementQuantity } from './venueSlice';
import { incrementAvQuantity, decrementAvQuantity } from './avSlice';
import { toggleMealSelection } from './mealsSlice';
import { calculateCosts, selectedItems, normalizePeople, formatMoney } from './calculations';
import TotalCost from './TotalCost';
import './ConferenceEvent.css';

function QuantityCard({ item, increment, decrement }) {
  return <article className="venue_main">
    <img src={item.img} alt={item.name} width="300" height="195" />
    <div className="card_body"><h3>{item.name}</h3><p className="unit_price">{formatMoney(item.cost)} <span>/ unit</span></p>
      <div className="button_container">
        <button aria-label={`Remove ${item.name}`} onClick={decrement} disabled={item.quantity === 0}>−</button>
        <output aria-label={`Quantity of ${item.name}`}>{item.quantity}</output>
        <button aria-label={`Add ${item.name}`} onClick={increment} disabled={Boolean(item.limit && item.quantity >= item.limit)}>+</button>
      </div>{item.limit && <small>{item.limit - item.quantity} of {item.limit} available</small>}
    </div>
  </article>;
}
QuantityCard.propTypes = {
  item: PropTypes.shape({ name: PropTypes.string.isRequired, img: PropTypes.string.isRequired, cost: PropTypes.number.isRequired, quantity: PropTypes.number.isRequired, limit: PropTypes.number }).isRequired,
  increment: PropTypes.func.isRequired, decrement: PropTypes.func.isRequired,
};
function ItemsDisplay({ items }) {
  if (!items.length) return <p className="empty_state">No items selected. Choose rooms, add-ons or meals to build your estimate.</p>;
  return <div className="table_scroll"><table className="table_item_data"><caption>Selected items and costs</caption>
    <thead><tr><th scope="col">Name</th><th scope="col">Unit Cost</th><th scope="col">Quantity</th><th scope="col">Subtotal</th></tr></thead>
    <tbody>{items.map(item => <tr key={`${item.type}-${item.name}`}><th scope="row">{item.name}</th><td>{formatMoney(item.cost)}</td><td>{item.type === 'meals' ? `For ${item.quantity} people` : item.quantity}</td><td>{formatMoney(item.cost * item.quantity)}</td></tr>)}</tbody>
  </table></div>;
}
ItemsDisplay.propTypes = { items: PropTypes.arrayOf(PropTypes.shape({ name: PropTypes.string.isRequired, type: PropTypes.string.isRequired, cost: PropTypes.number.isRequired, quantity: PropTypes.number.isRequired })).isRequired };

export default function ConferenceEvent() {
  const [showItems, setShowItems] = useState(false);
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const venueItems = useSelector(state => state.venue);
  const avItems = useSelector(state => state.av);
  const mealsItems = useSelector(state => state.meals);
  const dispatch = useDispatch();
  const totalCosts = calculateCosts(venueItems, avItems, mealsItems, numberOfPeople);
  const items = selectedItems(venueItems, avItems, mealsItems, numberOfPeople);
  const total = totalCosts.venue + totalCosts.av + totalCosts.meals;
  return <>
    <nav className="navbar_event_conference" aria-label="Conference planner"><a href="#venue" className="company_logo">BudgetEase<span>Conference Expense Planner</span></a><div className="nav_links"><a href="#venue">Venue</a><a href="#addons">Add-ons</a><a href="#meals">Meals</a></div><button className="details_button" onClick={() => setShowItems(true)}>Show Details</button></nav>
    <main className="main_container">
      <div className="planner_intro"><p className="eyebrow">BUILD YOUR EVENT</p><h1>A great event starts with a clear plan.</h1><p>Choose your spaces, equip the room and plan a meal for every guest.</p></div>
      <section id="venue" className="container_main" aria-labelledby="venue-title"><div className="section_heading"><h2 id="venue-title"><span>01</span> Venue Room Selection</h2><p>Choose the spaces that fit your event.</p></div>
        <div className="venue_selection">{venueItems.map((item, index) => <QuantityCard key={item.name} item={item} increment={() => dispatch(incrementQuantity(index))} decrement={() => dispatch(decrementQuantity(index))} />)}</div>
        <p className="total_cost" aria-live="polite">Venue Total Cost: <strong>{formatMoney(totalCosts.venue)}</strong></p>
      </section>
      <section id="addons" className="container_main" aria-labelledby="addons-title"><div className="section_heading"><h2 id="addons-title"><span>02</span> Add-ons Selection</h2><p>Everything you need for a smooth presentation.</p></div>
        <div className="addons_selection">{avItems.map((item, index) => <QuantityCard key={item.name} item={item} increment={() => dispatch(incrementAvQuantity(index))} decrement={() => dispatch(decrementAvQuantity(index))} />)}</div>
        <p className="total_cost" aria-live="polite">Add-ons Total Cost: <strong>{formatMoney(totalCosts.av)}</strong></p>
      </section>
      <section id="meals" className="container_main" aria-labelledby="meals-title"><div className="section_heading"><h2 id="meals-title"><span>03</span> Meals Selection</h2><p>Prices are per person. Each selected meal is served to all guests.</p></div>
        <div className="input-container"><label htmlFor="numberOfPeople">Number of People:</label><input id="numberOfPeople" type="number" min="1" step="1" value={numberOfPeople} onChange={event => setNumberOfPeople(event.target.value === '' ? '' : normalizePeople(event.target.value))} onBlur={() => setNumberOfPeople(normalizePeople(numberOfPeople))} /><span>Minimum 1 guest</span></div>
        <div className="meal_selection">{mealsItems.map((item, index) => <label className={`meal_item ${item.selected ? 'selected' : ''}`} key={item.name}><input type="checkbox" checked={item.selected} onChange={() => dispatch(toggleMealSelection(index))} /><span>{item.name}<small>Per person</small></span><strong>{formatMoney(item.cost)}</strong></label>)}</div>
        <p className="total_cost" aria-live="polite">Meals Total Cost: <strong>{formatMoney(totalCosts.meals)}</strong></p>
      </section>
    </main>
    <footer className="estimate_bar"><div><span>Your event estimate</span><strong aria-live="polite">{formatMoney(total)}</strong></div><button onClick={() => setShowItems(true)}>Show Details</button></footer>
    {showItems && <TotalCost totalCosts={totalCosts} ItemsDisplay={() => <ItemsDisplay items={items} />} onClose={() => setShowItems(false)} />}
  </>;
}
