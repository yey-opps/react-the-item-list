import React, {useState} from 'react';

export const Item = ({ item, onIncrement, onDecrement }) => {
    const [isSelected, setIsSelected] = useState(false);
    const handleRadioChange = () => {
        setIsSelected(!isSelected);
      };
    
  return (
    <li>
        <span style={{ textDecoration: isSelected ? 'line-through' : 'none' }}>
            <input type="radio" onChange={handleRadioChange} />
     
            {item.name}  
        </span>
      <button onClick={() => onDecrement(item.id)}>-</button>
      {item.quantity}
      <button onClick={() => onIncrement(item.id)}>+</button>
    </li>
  );
};

