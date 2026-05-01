import { useState } from 'react';

interface LoginProps {
  onLogin: (name: string, room: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ROOMS = [
  { id: 'general', name: '💬 Общий' },
  { id: 'random', name: '🎲 Рандом' },
  { id: 'help', name: '🆘 Помощь' }
];

export function Login({ onLogin, theme, toggleTheme }: LoginProps) {
  const [name, setName] = useState('');
  const [room, setRoom] = useState('general');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) onLogin(name.trim(), room);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden
      bg-gradient-to-br from-blue-200 via-indigo-200 to-purple-200
      dark:from-gray-950 dark:via-gray-900 dark:to-black transition-all duration-500">

      {/* Glow background */}
      <div className="absolute w-[500px] h-[500px] bg-blue-400/30 blur-[120px] rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-purple-400/30 blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />

      {/* Theme button */}
      <button
        onClick={toggleTheme}
        className="fixed top-5 right-5 px-4 py-2 rounded-2xl
        bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl
        border border-white/30 dark:border-gray-700
        shadow-xl hover:scale-110 active:scale-95 transition"
      >
        {theme === 'light' ? '🌙' : '☀️'}
      </button>

      {/* Card */}
      <div className="relative w-full max-w-md p-8 rounded-3xl
        bg-white/70 dark:bg-gray-800/70 backdrop-blur-2xl
        shadow-[0_20px_60px_rgba(0,0,0,0.25)]
        border border-white/30 dark:border-gray-700
        transition-all duration-300 hover:shadow-[0_25px_80px_rgba(0,0,0,0.35)]">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-2 drop-shadow-lg">💬</div>

          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600
            bg-clip-text text-transparent">
            RealTalk
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
            Чат в реальном времени
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-5">
            <label className="block text-sm mb-2 text-gray-600 dark:text-gray-300">
              Ваше ФИО
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Иванов Иван"
              required
              className="w-full px-4 py-3 rounded-xl border
              bg-white/70 dark:bg-gray-700/60
              border-gray-200 dark:border-gray-600
              focus:ring-2 focus:ring-blue-500 focus:shadow-lg
              outline-none text-gray-800 dark:text-white
              transition-all duration-300"
            />
          </div>

          {/* Rooms */}
          <div className="mb-6">
            <label className="block text-sm mb-2 text-gray-600 dark:text-gray-300">
              Комната
            </label>

            <div className="space-y-3">
              {ROOMS.map((r) => (
                <label
                  key={r.id}
                  className={`group flex items-center justify-between p-4 rounded-xl cursor-pointer
                  transition-all duration-300 border
                  ${
                    room === r.id
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-600 shadow-lg scale-[1.02]'
                      : 'bg-white/60 dark:bg-gray-700/60 border-gray-200 dark:border-gray-600 hover:scale-[1.03] hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{r.name}</span>
                  </div><input
                    type="radio"
                    value={r.id}
                    checked={room === r.id}
                    onChange={(e) => setRoom(e.target.value)}
                    className="hidden"
                  />

                  {/* Custom radio */}
                  <div
                    className={`w-4 h-4 rounded-full border-2
                    ${
                      room === r.id
                        ? 'bg-white border-white'
                        : 'border-gray-400 group-hover:border-blue-500'
                    }`}
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white
            bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600
            hover:from-blue-700 hover:to-purple-700
            shadow-xl hover:shadow-2xl
            active:scale-95 transition-all duration-300"
          >
            Войти 🚀
          </button>
        </form>
      </div>
    </div>
  );
}