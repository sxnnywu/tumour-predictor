import React from 'react';
import './Input.css';

// receive an input label
export default function Input({ label, value, onChange }) {
    return (
        <div className="input">
            <p>{label}</p>
            <div className="input-field">
                <input 
                    type="number" 
                    min="1" 
                    max="10" 
                    step="1"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                />
            </div>
        </div>
    )
}