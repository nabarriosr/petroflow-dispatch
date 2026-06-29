import { useEffect, useState } from 'react';

type Shipment = {
  id: number;
  cargo_type: string;
  volume_bbl: string;
  status: string;
  origin?: string;
  destination?: string;
  driver_name?: string;
};

const API = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export default function App() {
  const [rows, setRows] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    fetch(`${API}/shipments`)
      .then((r) => r.json())
      .then(setRows)
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const advance = async (id: number, status: string) => {
    await fetch(`${API}/shipments/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, changed_by: 'dispatcher-ui' }),
    });
    load();
  };

  if (loading) return <p className="muted">Cargando cola de despacho…</p>;

  return (
    <div className="page">
      <header>
        <h1>PetroFlow Dispatch</h1>
        <p className="muted">Cola operativa — turno diurno</p>
      </header>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Carga</th>
            <th>Volumen (bbl)</th>
            <th>Ruta</th>
            <th>Conductor</th>
            <th>Estado</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.cargo_type}</td>
              <td>{s.volume_bbl}</td>
              <td>
                {s.origin} → {s.destination}
              </td>
              <td>{s.driver_name ?? '—'}</td>
              <td>
                <span className={`badge ${s.status}`}>{s.status}</span>
              </td>
              <td>
                {s.status === 'assigned' && (
                  <button onClick={() => advance(s.id, 'in_transit')}>
                    Salida
                  </button>
                )}
                {s.status === 'in_transit' && (
                  <button onClick={() => advance(s.id, 'delivered')}>
                    Entregar
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
