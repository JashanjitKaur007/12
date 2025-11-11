import ShoppingCart from '../ShoppingCart';
import { useState } from 'react';

export default function ShoppingCartExample() {
  const [items, setItems] = useState([
    { id: '1', name: 'Chocolate Chip Cookies', price: 45, quantity: 2 },
    { id: '2', name: 'Cola Drink 500ml', price: 30, quantity: 1 },
  ]);

  return (
    <ShoppingCart
      isOpen={true}
      items={items}
      onClose={() => console.log('Close cart')}
      onUpdateQuantity={(id, qty) => {
        setItems(items.map(item => 
          item.id === id ? { ...item, quantity: qty } : item
        ));
      }}
      onRemoveItem={(id) => {
        setItems(items.filter(item => item.id !== id));
      }}
      onCheckout={() => console.log('Checkout clicked')}
    />
  );
}
