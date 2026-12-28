import React from "react";
export default function GameCard({ name, emoji, rating, players, genre }) {
  return <article className="card"><span className="emoji">{emoji}</span><h2>{name}</h2><p>Жанр: {genre}</p><p>Игроки: {players}</p><p className="rating">★ {rating} / 5</p></article>;
}
