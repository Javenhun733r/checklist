import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { parseItems } from './checklist.js';

const KEY = 'checklist.items';
const load = () => parseItems(localStorage.getItem(KEY));

function App() {
  const [items, setItems] = useState(load);
  const [saveFailed, setSaveFailed] = useState(false);
  const input = useRef(null);

  // Keeps a second open tab from overwriting newer changes with its old list.
  useEffect(() => {
    const onStorage = e => { if (e.key === KEY || e.key === null) setItems(load()); };
    addEventListener('storage', onStorage);
    return () => removeEventListener('storage', onStorage);
  }, []);

  function update(next) {
    setItems(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }

  function add(e) {
    e.preventDefault();
    const text = input.current.value.trim();
    if (!text) return;
    update([...items, { text, done: false }]);
    input.current.value = '';
  }

  function remove(item) {
    update(items.filter(i => i !== item));
    input.current.focus();
  }

  const done = items.filter(i => i.done).length;
  let progress = 'Поки порожньо. Додай перший пункт.';
  if (items.length) progress = `Виконано ${done} з ${items.length}`;
  if (saveFailed) progress = 'Не вдалося зберегти зміни в браузері.';

  return (
    <>
    {items.length > 0 && done === items.length && (
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 60 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i * 7) % 20 / 10}s` }} />
        ))}
      </div>
    )}
    <main>
      <div className="garland" aria-hidden="true">
        {items.map((_, index) => <i key={index} className={index < done ? 'lit' : undefined} />)}
      </div>
      <h1>Новорічний чеклист</h1>
      <p id="progress" role="status">{progress}</p>
      <form onSubmit={add}>
        <input ref={input} type="text" aria-label="Новий пункт" placeholder="Новий пункт" autoComplete="off" required />
        <button>Додати</button>
      </form>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <label>
              <input
                type="checkbox"
                checked={item.done}
                onChange={e => update(items.map(i => (i === item ? { ...i, done: e.target.checked } : i)))}
              />
              <span>{item.text}</span>
            </label>
            <button aria-label={`Видалити: ${item.text}`} onClick={() => remove(item)}>✕</button>
          </li>
        ))}
      </ul>
    </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
