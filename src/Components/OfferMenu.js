import React from 'react';
import './OfferMenu.css';
import { NavLink, useNavigate } from "react-router-dom";
import SectionHeader from "./SectionHeader";

import starters1_image from '../images/starters1-image.jpg';
import luxury_food from '../images/luxury-food.avif';
import luxury_drinks from '../images/luxury-drinks.avif';

/**
 * Navigates to the menu page and activates a specific tab.
 * We pass the tab id via location state so the Menu page can read it.
 */
function OfferCard({ image, alt, title, items, tabId }) {
  const navigate = useNavigate();

  return (
    <div
      className='offering offering-card'
      onClick={() => navigate('/menu', { state: { tab: tabId } })}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate('/menu', { state: { tab: tabId } })}
      aria-label={`View ${title} menu`}
    >
      <div className='offering-img-wrap'>
        <img src={image} alt={alt} loading="lazy" />
        <div className='offering-img-overlay'>
          <span>View {title}</span>
        </div>
      </div>
      <h2>{title}</h2>
      {items.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  );
}

function OfferMenu({ offering_btn_visibility }) {
  return (
    <div className='offerMenu-container section-margin'>
      <SectionHeader SectionHeader_text="What We Offer" />
      <div className='offerMenu'>

        <OfferCard
          image={starters1_image}
          alt="Starters selection"
          title="Starters"
          items={['Meaty', 'Vegetarian', 'Vegan']}
          tabId="traditional"
        />

        <div className='offering middle-offering'>
          <h1>We Offer Only The Best</h1>
          <p>
            The Grand Delight takes an old-world approach to service with a modern,
            new-world approach to cuisine. Our wine list conveys the finest from around the world.
          </p>
          <NavLink className='primary-btn' id={offering_btn_visibility} to="/menu">
            View Full Menu
          </NavLink>
          <OfferCard
            image={luxury_food}
            alt="Luxury main course"
            title="Mains"
            items={['Breakfast', 'Starters', 'Meals', 'Desserts']}
            tabId="signature"
          />
        </div>

        <OfferCard
          image={luxury_drinks}
          alt="Luxury drinks selection"
          title="Drinks"
          items={['Soft drinks', 'Wine & beer', 'Spirits', 'Cocktails']}
          tabId="drinks"
        />

        <div className='woodBackground-container'>
          <img
            className='woodBackground'
            src={require('../images/wood-background.jpg')}
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

export default OfferMenu;
