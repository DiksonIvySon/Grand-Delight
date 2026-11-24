import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

const reviews = [
  {
    name: "Amara Dlamini",
    initials: "AD",
    color: "#7B5EA7",
    stars: 5,
    text: "An absolutely incredible experience. The food was divine and the atmosphere is unmatched in Sandton. Every dish felt like a work of art.",
  },
  {
    name: "Samuel Okoye",
    initials: "SO",
    color: "#2E7D6B",
    stars: 5,
    text: "From the moment we walked in, we felt like royalty. The Cape Malay curry is a must-try. Service was impeccable from start to finish.",
  },
  {
    name: "Robin Steyn",
    initials: "RS",
    color: "#B8860B",
    stars: 4,
    text: "Exceptional presentation and beautifully crafted dishes. Grand Delight truly lives up to its name. We will be back for every special occasion.",
  },
  {
    name: "Maxine Ferreira",
    initials: "MF",
    color: "#8B3A3A",
    stars: 5,
    text: "The signature dishes are outstanding. The wine list is superb and the sommelier's recommendations were spot on. A truly five-star experience.",
  },
];

function StarRating({ count }) {
  return (
    <div className="rating-stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <FontAwesomeIcon
          key={i}
          icon={faStar}
          className="star-icon"
          style={{ color: i < count ? '#DAA520' : '#ddd' }}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <div className="review-card">
      <StarRating count={review.stars} />
      <p className="review-text">&ldquo;{review.text}&rdquo;</p>
      <div className="reviewer-profile">
        <div className="reviewer-avatar" style={{ backgroundColor: review.color }}>
          {review.initials}
        </div>
        <h4 className="reviewer-name">{review.name}</h4>
      </div>
    </div>
  );
}

function Testimonials() {
  return (
    <section className="testimonials section-margin">
      <div className="testimonials-header">
        <p className="testimonials-label">What Our Guests Say</p>
        <h2 className="testimonials-title">Guest Testimonials</h2>
      </div>
      <div className="testimonials-grid">
        {reviews.map((review) => (
          <ReviewCard key={review.name} review={review} />
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
