import { useState, useEffect } from 'react'

function App() {
  const [assets, setAssets] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [form, setForm] = useState({ name: '', category: 'Hardware', status: 'Excelente' });

  const API_URL = 'http://localhost:3000/assets';

  useEffect(() => {
    fetch(API_URL).then(res => res.json()).then(setAssets);
  }, []);

  const addAsset = async () => {
    if (!form.name.trim()) return;
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    setAssets([...assets, data]);
    setForm({ ...form, name: '' });
  };

  const deleteAsset = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    setAssets(assets.filter(a => a._id !== id));
  };

  const toggleStatus = async (id, currentStatus) => {
    const statuses = ['Excelente', 'Mantenimiento', 'Reparación'];
    const nextStatus = statuses[(statuses.indexOf(currentStatus) + 1) % statuses.length];
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus })
    });
    const updated = await res.json();
    setAssets(assets.map(a => a._id === id ? updated : a));
  };

  // Lógica de Dashboard y Filtro
  const stats = {
    total: assets.length,
    ok: assets.filter(a => a.status === 'Excelente').length,
    warn: assets.filter(a => a.status === 'Mantenimiento').length,
    crit: assets.filter(a => a.status === 'Reparación').length,
  };

  const filteredAssets = assets.filter(a => 
    a.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0f172a', color: '#f8fafc', padding: '40px 20px', fontFamily: 'system-ui' }}>
      <header style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#38bdf8', margin: 0 }}>🛠️ TechTracker Pro</h1>
        <p style={{ color: '#94a3b8' }}>Panel de Control de Infraestructura</p>
      </header>

      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        
        {/* DASHBOARD WIDGETS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginBottom: '30px' }}>
          {[
            { label: 'Total', val: stats.total, color: '#38bdf8' },
            { label: 'Excelente', val: stats.ok, color: '#10b981' },
            { label: 'Revisión', val: stats.warn, color: '#fbbf24' },
            { label: 'Crítico', val: stats.crit, color: '#ef4444' }
          ].map(s => (
            <div key={s.label} style={{ backgroundColor: '#1e293b', padding: '15px', borderRadius: '12px', textAlign: 'center', borderBottom: `4px solid ${s.color}` }}>
              <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#94a3b8' }}>{s.label}</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{s.val}</div>
            </div>
          ))}
        </div>

        {/* BUSCADOR Y REGISTRO */}
        <div style={{ backgroundColor: '#1e293b', padding: '20px', borderRadius: '16px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input 
              style={{ flex: 2, padding: '12px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white' }}
              placeholder="🔍 Buscar activo (ej: R36, Discover...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <input 
              style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white' }}
              placeholder="Nuevo nombre"
              value={form.name}
              onChange={(e) => setForm({...form, name: e.target.value})}
            />
            <select 
              style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#0f172a', color: 'white' }}
              value={form.category}
              onChange={(e) => setForm({...form, category: e.target.value})}
            >
              <option value="Hardware">Hardware</option>
              <option value="Vehículo">Vehículo</option>
              <option value="Redes">Redes</option>
            </select>
            <button onClick={addAsset} style={{ padding: '12px 20px', backgroundColor: '#0284c7', border: 'none', borderRadius: '8px', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>
              Añadir
            </button>
          </div>
        </div>

        {/* LISTADO FILTRADO */}
        <div style={{ display: 'grid', gap: '10px' }}>
          {filteredAssets.map(asset => (
            <div key={asset._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1e293b', padding: '15px 20px', borderRadius: '12px', borderLeft: `5px solid ${asset.category === 'Vehículo' ? '#fbbf24' : '#10b981'}` }}>
              <div>
                <h3 style={{ margin: 0 }}>{asset.name}</h3>
                <div style={{ fontSize: '0.8rem', marginTop: '4px' }}>
                  <span style={{ color: '#94a3b8' }}>{asset.category} </span>
                  <span 
                    onClick={() => toggleStatus(asset._id, asset.status)}
                    style={{ cursor: 'pointer', fontWeight: 'bold', color: asset.status === 'Excelente' ? '#10b981' : asset.status === 'Mantenimiento' ? '#fbbf24' : '#ef4444' }}
                  >
                    ● {asset.status}
                  </span>
                </div>
              </div>
              <button onClick={() => deleteAsset(asset._id)} style={{ background: 'none', border: '1px solid #475569', color: '#94a3b8', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer' }}>Eliminar</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App;