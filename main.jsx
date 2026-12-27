import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import ThreeCards from './ThreeCards.jsx';
import './style.css';
const Page = window.location.pathname.startsWith('/three') ? ThreeCards : App;
createRoot(document.getElementById('root')).render(<Page />);
