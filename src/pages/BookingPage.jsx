import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const BookingPage = () => {
    useScrollReveal();

    return (
        <main className="standalone-booking-container">
            {/* Image Side */}
            <div className="booking-image-side">
                <img src="/booking_hero_sharp.png" alt="Luxury Salon Experience" />
                <div className="booking-image-overlay"></div>
                <div className="booking-image-content">
                    <p className="pre-heading" style={{ color: 'var(--gold-color)' }}>CURATING ELEGANCE</p>
                    <h2 className="section-title" style={{ color: '#fff' }}>THE CONCIERGE <span style={{ color: 'var(--gold-color)' }}>EXPERIENCE</span></h2>
                </div>
            </div>

            {/* Form Side */}
            <div className="booking-form-side reveal">
                <p className="pre-heading" style={{ color: 'var(--gold-color)' }}>THE RESERVATION</p>
                <h2 className="section-title" style={{ color: '#fff' }}>BOOK AN <br /> <span style={{ color: 'var(--gold-color)' }}>APPOINTMENT</span></h2>

                <form className="luxury-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label>GUEST NAME</label>
                            <input type="text" placeholder="YOUR FULL NAME" className="booking-input" />
                        </div>
                        <div className="form-group">
                            <label>MOBILE NUMBER</label>
                            <input type="tel" placeholder="+91 00000 00000" className="booking-input" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>SERVICE INTEREST</label>
                        <select className="booking-input">
                            <option>— SELECT SERVICE —</option>
                            <option>HAIR COUTURE</option>
                            <option>MASTER COLOR ARTISTRY</option>
                            <option>SKIN RENAISSANCE</option>
                            <option>GLAMOUR MAKEUP</option>
                            <option>PMU ARTISTRY</option>
                        </select>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>PREFERRED DATE</label>
                            <input type="date" className="booking-input" />
                        </div>
                        <div className="form-group">
                            <label>TIMESLOT</label>
                            <select className="booking-input">
                                <option>10:00 AM - 12:00 PM</option>
                                <option>12:00 PM - 02:00 PM</option>
                                <option>02:00 PM - 04:00 PM</option>
                                <option>04:00 PM - 06:00 PM</option>
                                <option>06:00 PM - 08:00 PM</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: '22px' }}>
                        <label>NEAREST SALON</label>
                        <select className="booking-input">
                            <option>DHARAMPETH, NAGPUR</option>
                            <option>CIVIL LINES, NAGPUR</option>
                        </select>
                    </div>

                    <button type="submit" className="booking-submit-btn">COMPLETE RESERVATION</button>
                    <p className="form-note">OUR CONCIERGE WILL CONTACT YOU WITHIN 1 HOUR.</p>
                </form>
            </div>
        </main>
    );
};

export default BookingPage;
