import React, { useState } from 'react';

function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState('');
  const [discountPercent, setDiscountPercent] = useState('');
  const [discountedPrice, setDiscountedPrice] = useState(null);

  const calculateDiscount = () => {
    const price = parseFloat(originalPrice);
    const discount = parseFloat(discountPercent);

    const discountAmount = (price * discount) / 100;
    const finalPrice = price - discountAmount;

    setDiscountedPrice(finalPrice.toFixed(2));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Discount Calculator</h2>
      
      <div style={{ marginBottom: '10px' }}>
        <label>Original Price: </label>
        <input 
          type="number" 
          value={originalPrice} 
          onChange={(e) => setOriginalPrice(e.target.value)} 
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>Discount (%): </label>
        <input 
          type="number" 
          value={discountPercent} 
          onChange={(e) => setDiscountPercent(e.target.value)} 
        />
      </div>

      <button onClick={calculateDiscount}>Calculate</button>

      {discountedPrice !== null && (
        <div style={{ marginTop: '20px' }}>
          <strong>Discounted Price: ${discountedPrice}</strong>
        </div>
      )}
    </div>
  );
}

export default DiscountCalculator;
