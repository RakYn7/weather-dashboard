import React, { useState, useEffect } from 'react';
import { getSensorData } from '../api/supabase';
import WeatherCards from '../components/WeatherCards';

const Dashboard = () => {
  const [historico, setHistorico] = useState([]);
  const [actual, setActual] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const datos = await getSensorData();
      if (datos.length > 0) {
        setHistorico(datos);
        setActual(datos[0]);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#0056b3', textAlign: 'center' }}>Estación Meteorológica</h1>

      <WeatherCards data={actual} />

      <h3 style={{ marginTop: '40px', textAlign: 'center' }}>Historial de Lecturas</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #0056b3' }}>
            <th>Fecha y Hora</th>
            <th>Temperatura (°C)</th>
            <th>Humedad (%)</th>
            <th>ID Sensor</th>
          </tr>
        </thead>
        <tbody>
          {historico.map((registro, idx) => (
            <tr key={registro.id || idx} style={{ borderBottom: '1px solid #eee', textAlign: 'center' }}>
              <td>{registro.created_at ? new Date(registro.created_at).toLocaleString() : 'N/A'}</td>
              <td>{registro.temperatura}</td>
              <td>{registro.humedad}</td>
              <td>{registro.id_sensor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;