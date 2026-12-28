import React from "react";
import GameCard from './GameCard.jsx';
export default function ThreeCards(){return <main><header><p>МОЯ КОЛЛЕКЦИЯ</p><h1>Любимые игры 🎮</h1><span>Три карточки игр на React</span></header><div className="cards"><GameCard name="Minecraft" emoji="⛏️" players="1+" rating="4.8" genre="Песочница"/><GameCard name="Brawl Stars" emoji="⭐" players="1–6" rating="4.6" genre="Экшен"/><GameCard name="Rocket League" emoji="🚗" players="1–8" rating="4.7" genre="Спорт"/></div></main>}
