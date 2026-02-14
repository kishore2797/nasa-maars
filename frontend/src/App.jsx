import { useState, useEffect } from 'react';

function App() {
  const [data, setData] = useState([]);
  const [paths, setPaths] = useState([]);

  const fetchAll = async () => {
    const [d, p] = await Promise.all([
      fetch('/api/maars/data').then(r => r.json()),
      fetch('/api/maars/paths').then(r => r.json()),
    ]);
    setData(d);
    setPaths(p);
  };

  useEffect(() => { fetchAll(); }, []);

  const addData = async () => {
    await fetch('/api/maars/data', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'spectrum' }) });
    fetchAll();
  };

  const addPath = async () => {
    await fetch('/api/maars/path', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ goal: { x: 10, y: 10 } }) });
    fetchAll();
  };

  return (
    <div style={{ padding: '2rem', maxWidth: 800, margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem', borderBottom: '2px solid #fc3d21', paddingBottom: '1rem' }}>
        <h1 style={{ margin: 0 }}>🤖 MAARS</h1>
        <p style={{ margin: '0.25rem 0 0', color: '#8b92a8' }}>Drive-By Science & Energy-Optimal AutoNav</p>
      </header>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button onClick={addData} style={{ padding: '0.5rem 1rem', background: '#0b3d91', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Add DBS Data</button>
        <button onClick={addPath} style={{ padding: '0.5rem 1rem', background: '#0b3d91', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Plan EOA Path</button>
      </div>

      <section style={{ marginBottom: '2rem' }}>
        <h3>📊 Drive-By Science Queue (by impact)</h3>
        {data.slice(0, 5).map(d => (
          <div key={d.id} style={{ background: '#12162e', border: '1px solid #1e2749', borderRadius: 6, padding: '0.5rem 1rem', marginBottom: '0.5rem' }}>
            {d.id} · {d.type} · Impact: {d.impact}%
          </div>
        ))}
      </section>

      <section>
        <h3>🛤️ Energy-Optimal Paths</h3>
        {paths.slice(0, 5).map(p => (
          <div key={p.id} style={{ background: '#12162e', border: '1px solid #1e2749', borderRadius: 6, padding: '0.5rem 1rem', marginBottom: '0.5rem' }}>
            {p.id} · Goal: ({p.goal?.x},{p.goal?.y}) · Energy: {p.energy}% · Cells: {p.cells}
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
