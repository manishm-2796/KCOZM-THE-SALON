import React, { createContext, useState, useContext } from 'react';

const InquiryContext = createContext();

export const useInquiry = () => useContext(InquiryContext);

export const InquiryProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [interest, setInterest] = useState('General');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const openInquiry = (serviceInterest) => {
    setInterest(serviceInterest || 'General');
    setIsSubmitted(false);
    setIsOpen(true);
  };

  const closeInquiry = () => {
    setIsOpen(false);
  };

  const submitInquiry = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      closeInquiry();
    }, 3000);
  };

  return (
    <InquiryContext.Provider value={{ isOpen, openInquiry, closeInquiry, interest, submitInquiry, isSubmitted }}>
      {children}
    </InquiryContext.Provider>
  );
};
