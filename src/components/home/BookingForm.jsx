import React from 'react';

const BookingForm = () => {
    return (
        <section id="booking" className="booking-section section-container"
            style={{ backgroundColor: '#0a0a0a', padding: 0, marginTop: '50px' }}>
            <div style={{ width: '100%', margin: 0, padding: 0 }}>
                <div className="booking-wrapper" style={{ display: 'flex', flexWrap: 'wrap', background: '#0a0a0a' }}>

                    {/* Image Side */}
                    <div className="booking-image" style={{ flex: 1.2, minWidth: '300px', display: 'flex', position: 'relative' }}>
                        {/* Premium Image Styling: Contrast, slight darkening */}
                        <img src="/hero_ladies_hair.png" alt="Premium Booking Display"
                            style={{ width: '100%', objectFit: 'cover', objectPosition: 'center top', minHeight: '100%', filter: 'contrast(1.05) brightness(0.85)', transition: 'transform 0.6s ease' }} />

                        {/* Luxury Gradient Overlay (Dark to Gold Vignette) */}
                        <div
                            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(197,160,89,0.15) 100%)', pointerEvents: 'none', zIndex: 1 }}>
                        </div>

                        {/* Delicate inset gold border for that classic premium framed look */}
                        <div
                            style={{ position: 'absolute', top: '20px', right: '20px', bottom: '20px', left: '20px', border: '1px solid rgba(197, 160, 89, 0.4)', pointerEvents: 'none', zIndex: 2 }}>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="booking-form-wrapper"
                        style={{ flex: 1, minWidth: '300px', padding: '40px 50px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <p className="pre-heading"
                            style={{ color: '#c5a059', letterSpacing: '4px', fontSize: '0.7rem', marginBottom: '8px', textTransform: 'uppercase' }}>
                            RESERVATIONS</p>
                        <h2 className="section-title"
                            style={{ color: '#fff', fontFamily: "'Playfair Display', Georgia, serif", fontSize: '2.2rem', marginBottom: '0px', textAlign: 'left', lineHeight: 1.1 }}>
                            Book An</h2>
                        <h2 className="section-title"
                            style={{ color: '#c5a059', fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '2.2rem', marginBottom: '20px', textAlign: 'left', lineHeight: 1.1 }}>
                            Appointment</h2>

                        <form className="reservation-form">
                            <div style={{ display: 'flex', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
                                <div style={{ flex: 1, minWidth: '150px' }}>
                                    <label
                                        style={{ display: 'block', color: '#c5a059', fontSize: '0.65rem', letterSpacing: '2px', marginBottom: '6px', textTransform: 'uppercase', fontWeight: 500 }}>First Name</label>
                                    <input type="text" placeholder="Your name"
                                        style={{ width: '100%', background: 'transparent', border: '1px solid rgba(197, 160, 89, 0.3)', padding: '9px 12px', color: '#fff', fontFamily: 'inherit', fontSize: '0.85rem', outline: 'none', transition: 'border 0.3s' }}
                                        onFocus={(e) => e.target.style.borderColor = '#c5a059'}
                                        onBlur={(e) => e.target.style.borderColor = 'rgba(197, 160, 89, 0.3)'} />
                                </div>
                                <div style={{ flex: 1, minWidth: '150px' }}>
                                    <label
                                        style={{ display: 'block', color: '#c5a059', fontSize: '0.65rem', letterSpacing: '2px', marginBottom: '6px', textTransform: 'uppercase', fontWeight: 500 }}>Mobile Number</label>
                                    <input type="tel" placeholder="+91 00000 00000"
                                        style={{ width: '100%', background: 'transparent', border: '1px solid rgba(197, 160, 89, 0.3)', padding: '9px 12px', color: '#fff', fontFamily: 'inherit', fontSize: '0.85rem', outline: 'none', transition: 'border 0.3s' }}
                                        onFocus={(e) => e.target.style.borderColor = '#c5a059'}
                                        onBlur={(e) => e.target.style.borderColor = 'rgba(197, 160, 89, 0.3)'} />
                                </div>
                            </div>

                            <div style={{ marginBottom: '14px' }}>
                                <label
                                    style={{ display: 'block', color: '#c5a059', fontSize: '0.65rem', letterSpacing: '2px', marginBottom: '6px', textTransform: 'uppercase', fontWeight: 500 }}>Service</label>
                                <select
                                    defaultValue=""
                                    style={{ width: '100%', background: 'transparent', border: '1px solid rgba(197, 160, 89, 0.3)', padding: '9px 12px', color: '#fff', fontFamily: 'inherit', fontSize: '0.85rem', outline: 'none', appearance: 'none', cursor: 'pointer', transition: 'border 0.3s' }}
                                    onFocus={(e) => e.target.style.borderColor = '#c5a059'}
                                    onBlur={(e) => e.target.style.borderColor = 'rgba(197, 160, 89, 0.3)'}>
                                    <option value="" disabled style={{ color: '#666' }}>— Select Service —</option>
                                    <option value="Hair" style={{ color: '#000' }}>Hair Cutting &amp; Styling</option>
                                    <option value="Coloring" style={{ color: '#000' }}>Hair Coloring</option>
                                    <option value="Spa" style={{ color: '#000' }}>Hair Spa &amp; Treatments</option>
                                    <option value="Makeup" style={{ color: '#000' }}>Bridal &amp; Party Makeup</option>
                                    <option value="Skin" style={{ color: '#000' }}>Skin Care &amp; Facials</option>
                                    <option value="Nails" style={{ color: '#000' }}>Nail Art &amp; Extensions</option>
                                </select>
                            </div>

                            <div style={{ display: 'flex', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
                                <div style={{ flex: 1, minWidth: '130px' }}>
                                    <label
                                        style={{ display: 'block', color: '#c5a059', fontSize: '0.65rem', letterSpacing: '2px', marginBottom: '6px', textTransform: 'uppercase', fontWeight: 500 }}>Preferred Date</label>
                                    <input type="date"
                                        style={{ width: '100%', background: 'transparent', border: '1px solid rgba(197, 160, 89, 0.3)', padding: '9px 12px', color: '#fff', fontFamily: 'inherit', fontSize: '0.85rem', outline: 'none', transition: 'border 0.3s', colorScheme: 'dark' }}
                                        onFocus={(e) => e.target.style.borderColor = '#c5a059'}
                                        onBlur={(e) => e.target.style.borderColor = 'rgba(197, 160, 89, 0.3)'} />
                                </div>
                                <div style={{ flex: 1, minWidth: '130px' }}>
                                    <label
                                        style={{ display: 'block', color: '#c5a059', fontSize: '0.65rem', letterSpacing: '2px', marginBottom: '6px', textTransform: 'uppercase', fontWeight: 500 }}>Preferred Time</label>
                                    <select
                                        defaultValue=""
                                        style={{ width: '100%', background: 'transparent', border: '1px solid rgba(197, 160, 89, 0.3)', padding: '9px 12px', color: '#fff', fontFamily: 'inherit', fontSize: '0.85rem', outline: 'none', appearance: 'none', cursor: 'pointer', transition: 'border 0.3s' }}
                                        onFocus={(e) => e.target.style.borderColor = '#c5a059'}
                                        onBlur={(e) => e.target.style.borderColor = 'rgba(197, 160, 89, 0.3)'}>
                                        <option value="" disabled style={{ color: '#666' }}>— Select Time —</option>
                                        <option value="10:00 AM" style={{ color: '#000' }}>10:00 AM</option>
                                        <option value="12:00 PM" style={{ color: '#000' }}>12:00 PM</option>
                                        <option value="2:00 PM" style={{ color: '#000' }}>02:00 PM</option>
                                        <option value="4:00 PM" style={{ color: '#000' }}>04:00 PM</option>
                                        <option value="6:00 PM" style={{ color: '#000' }}>06:00 PM</option>
                                    </select>
                                </div>
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <label
                                    style={{ display: 'block', color: '#c5a059', fontSize: '0.65rem', letterSpacing: '2px', marginBottom: '6px', textTransform: 'uppercase', fontWeight: 500 }}>Nearest Salon</label>
                                <select
                                    defaultValue=""
                                    style={{ width: '100%', background: 'transparent', border: '1px solid rgba(197, 160, 89, 0.3)', padding: '9px 12px', color: '#fff', fontFamily: 'inherit', fontSize: '0.85rem', outline: 'none', appearance: 'none', cursor: 'pointer', transition: 'border 0.3s' }}
                                    onFocus={(e) => e.target.style.borderColor = '#c5a059'}
                                    onBlur={(e) => e.target.style.borderColor = 'rgba(197, 160, 89, 0.3)'}>
                                    <option value="" disabled style={{ color: '#666' }}>— Select Location —</option>
                                    <option value="Chandigarh" style={{ color: '#000' }}>Nagpur</option>
                                    <option value="Mohali" style={{ color: '#000' }}>Mohali (Sector 70)</option>
                                    <option value="Panchkula" style={{ color: '#000' }}>Panchkula</option>
                                    <option value="Delhi" style={{ color: '#000' }}>Delhi (Vasant Vihar)</option>
                                </select>
                            </div>

                            <button type="submit"
                                style={{ width: '100%', background: '#e0b968', color: '#000', border: 'none', padding: '12px', fontFamily: 'inherit', fontSize: '0.8rem', letterSpacing: '3px', fontWeight: 600, textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.3s ease' }}
                                onMouseOver={(e) => e.target.style.background = '#c5a059'}
                                onMouseOut={(e) => e.target.style.background = '#e0b968'}>CONFIRM RESERVATION</button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default BookingForm;
