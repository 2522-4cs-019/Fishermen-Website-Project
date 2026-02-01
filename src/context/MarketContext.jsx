import React, { createContext, useState, useContext } from 'react';

const MarketContext = createContext();

export const useMarket = () => {
  const context = useContext(MarketContext);
  // Optional: check if context exists to debug easier in future
  if (!context) {
    throw new Error("useMarket must be used within a MarketProvider");
  }
  return context;
};

export const MarketProvider = ({ children }) => {
  const [items, setItems] = useState([
    {
      id: 1,
      fishType: 'Surmai',
      weight: 20,
      price: 1200,
      currentBid: 1250,
      grade: 'A+',
      seller: 'Ali Fisherman',
      sellerId: 'seller123',
      image: 'https://placehold.co/100x100/blue/white?text=Surmai',
      timeLeft: '02:15:00',
      status: 'active'
    }
    // ... add more mock data if you want
  ]);

  const addAuction = (newItem, sellerName) => {
    const itemWithDetails = {
      ...newItem,
      id: Date.now(),
      seller: sellerName || 'Unknown Captain',
      sellerId: 'seller123',
      currentBid: Number(newItem.price),
      timeLeft: '2h 00m',
      status: 'active'
    };
    setItems((prev) => [itemWithDetails, ...prev]);
  };

  const placeBid = (id, amount) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, currentBid: Number(amount) } : item
    ));
  };

  const endAuction = (id) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, status: 'ended', timeLeft: 'Ended' } : item
    ));
  };

  return (
    <MarketContext.Provider value={{ items, addAuction, placeBid, endAuction }}>
      {children}
    </MarketContext.Provider>
  );
};