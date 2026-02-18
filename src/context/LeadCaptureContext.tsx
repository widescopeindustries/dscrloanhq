'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface LeadCaptureContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const LeadCaptureContext = createContext<LeadCaptureContextType>({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
});

export function LeadCaptureProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <LeadCaptureContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </LeadCaptureContext.Provider>
  );
}

export function useLeadCapture() {
  return useContext(LeadCaptureContext);
}
