import React from 'react';
import './Button.css';

export default function Button({ label, onClick }) {
  return <button onClick={onClick} className="storybook-button">{label}</button>;
}