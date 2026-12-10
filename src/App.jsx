import { useState } from 'react';
import './App.css';
import ConferenceEvent from './ConferenceEvent';
import AboutUs from './AboutUs';
export default function App() {
  const [showVenue, setShowVenue] = useState(false);
  if (showVenue) return <ConferenceEvent />;
  return <main className="first_page"><div className="main_event"><div className="first_page_name_btn"><p className="eyebrow">BUDGETEASE · EVENT PLANNING</p><h1>Conference<br />Expense Planner</h1><p className="budget_sentence">Plan your next major event with us.</p><button onClick={() => setShowVenue(true)} className="get-started-btn">Get Started <span aria-hidden="true">→</span></button><p className="landing_note">Choose your venue. Add the details. Know the cost.</p></div><div className="aboutus_main"><p className="eyebrow">WELCOME TO BUDGETEASE</p><AboutUs /></div></div></main>;
}
