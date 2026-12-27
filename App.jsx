import GameCard from './GameCard.jsx';
const games = [
  { id: 1, name: 'Minecraft', emoji: '⛏️', players: '1+', rating: '4.8', genre: 'Песочница' },
  { id: 2, name: 'Brawl Stars', emoji: '⭐', players: '1–6', rating: '4.6', genre: 'Экшен' },
  { id: 3, name: 'Rocket League', emoji: '🚗', players: '1–8', rating: '4.7', genre: 'Спорт' },
  { id: 4, name: 'Stardew Valley', emoji: '🌱', players: '1–4', rating: '4.9', genre: 'Симулятор' },
  { id: 5, name: 'Chess', emoji: '♟️', players: '2', rating: '4.8', genre: 'Стратегия' },
  { id: 6, name: 'Terraria', emoji: '🌳', players: '1+', rating: '4.8', genre: 'Приключение' },
  { id: 7, name: 'Fall Guys', emoji: '🏁', players: '1+', rating: '4.3', genre: 'Аркада' },
];
export default function App() {
  const isFirstTask = window.location.pathname.startsWith('/three');
  return <main><header><p>МОЯ КОЛЛЕКЦИЯ</p><h1>Любимые игры 🎮</h1><span>Карточки созданы с помощью React и props</span></header><div className="cards">{isFirstTask ? <><GameCard {...games[0]} /><GameCard {...games[1]} /><GameCard {...games[2]} /></> : games.map(game => <GameCard key={game.id} {...game} />)}</div></main>;
}
