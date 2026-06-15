import React from 'react';
import { useInquiry } from '../../context/InquiryContext';

export const InquiryModal = () => {
    const { isOpen, closeInquiry, interest, submitInquiry, isSubmitted } = useInquiry();

    if (!isOpen) return null;

    return (
        <div className="inquiry-modal-overlay" id="inquiryModal" style={{ display: 'flex' }}>
            <div className="inquiry-modal-content reveal-scale active">
                <button className="close-inquiry-modal" onClick={closeInquiry}><i className="fa-solid fa-xmark"></i></button>
                <div className="inquiry-header">
                    <p className="pre-heading" style={{ color: 'var(--gold-color)', marginBottom: '5px' }}>JOIN THE ELITE</p>
                    <h2 id="inquiryTitle">CONSULT WITH OUR <span style={{ color: 'var(--gold-color)' }}>MASTERS</span></h2>
                    <div className="divider" style={{ margin: '15px 0', width: '40px', height: '2px' }}></div>
                </div>
                {!isSubmitted ? (
                    <form className="inquiry-form" id="mainInquiryForm" onSubmit={submitInquiry}>
                        <div className="form-row">
                            <div className="form-group">
                                <label>FULL NAME</label>
                                <input type="text" placeholder="John Doe" required />
                            </div>
                            <div className="form-group">
                                <label>PHONE NUMBER</label>
                                <input type="tel" placeholder="+91 98XXX XXXXX" required />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>EMAIL ADDRESS</label>
                            <input type="email" placeholder="john@example.com" required />
                        </div>
                        <div className="form-group">
                            <label>INTERESTED IN</label>
                            <select id="inquiryInterest" defaultValue={interest}>
                                <option value="General">General Inquiry</option>
                                <option value="Booking">Book Appointment</option>
                                <option value="Service">Bespoke Service</option>
                                <option value="Franchise">Franchise Partnership</option>
                                <option value="Products">Premium Products</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>YOUR MESSAGE</label>
                            <textarea rows="3" placeholder="Tell us about your requirements..."></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary inquiry-submit-btn">SEND REQUEST <i className="fa-solid fa-paper-plane" style={{ marginLeft: '10px' }}></i></button>
                    </form>
                ) : (
                    <div id="formFeedback" className="form-feedback" style={{ display: 'block' }}>
                        <div className="feedback-icon"><i className="fa-solid fa-check-double"></i></div>
                        <h3>REQUEST RECEIVED</h3>
                        <p>One of our luxury consultants will contact you shortly.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export const BottomActionBar = () => {
    return (
        <div className="mobile-bottom-nav">
            <a href="tel:+919888514006" className="action-btn">
                <i className="fa-solid fa-phone"></i>
                <span>Call Now</span>
            </a>
            <a href="/#/booking" className="action-btn">
                <i className="fa-solid fa-calendar-check"></i>
                <span>Book Now</span>
            </a>
            <a href="/#/salon-finder" className="action-btn">
                <i className="fa-solid fa-location-dot"></i>
                <span>Salon Finder</span>
            </a>
        </div>
    );
};
