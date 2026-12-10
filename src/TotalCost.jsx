import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { formatMoney } from './calculations';
import './TotalCost.css';
export default function TotalCost({ totalCosts, ItemsDisplay, onClose }) {
  const dialogRef = useRef(null);
  const total_amount = totalCosts.venue + totalCosts.av + totalCosts.meals;
  useEffect(() => { const dialog = dialogRef.current; dialog.showModal(); return () => dialog.close(); }, []);
  return <dialog ref={dialogRef} className="pricing-app" aria-labelledby="summary-title" onCancel={onClose}>
    <div className="display_box"><div className="summary_header"><div><p className="eyebrow">YOUR EVENT, ITEM BY ITEM</p><h2 id="summary-title">Total cost for the event</h2></div><button aria-label="Close details" onClick={onClose}>×</button></div>
    <p id="pre_fee_cost_display" className="price">{formatMoney(total_amount)}</p>
    <dl className="subtotal_summary"><div><dt>Venue</dt><dd>{formatMoney(totalCosts.venue)}</dd></div><div><dt>Add-ons</dt><dd>{formatMoney(totalCosts.av)}</dd></div><div><dt>Meals</dt><dd>{formatMoney(totalCosts.meals)}</dd></div></dl>
    <div className="render_items"><ItemsDisplay /></div><button className="continue_button" onClick={onClose}>Continue planning</button></div>
  </dialog>;
}
TotalCost.propTypes = { totalCosts: PropTypes.shape({ venue: PropTypes.number.isRequired, av: PropTypes.number.isRequired, meals: PropTypes.number.isRequired }).isRequired, ItemsDisplay: PropTypes.elementType.isRequired, onClose: PropTypes.func.isRequired };
