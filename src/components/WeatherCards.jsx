import React from 'react';

const WeatherCards = ({ data }) => {
  if (!data) return <p>Cargando sensores...</p>;

  return (
    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', minWidth: '120px', textAlign: 'center' }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#555' }}>Temperatura</h3>
        <p style={{ fontSize: '24px', color: '#0056b3', margin: 0, fontWeight: 'bold' }}>
          {data.temperatura ?? 'N/A'} °C
        </p>
      </div>
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', minWidth: '120px', textAlign: 'center' }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#555' }}>Humedad</h3>
        <p style={{ fontSize: '24px', color: '#0056b3', margin: 0, fontWeight: 'bold' }}>
          {data.humedad ?? 'N/A'} %
        </p>
      </div>
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', minWidth: '120px', textAlign: 'center' }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#555' }}>ID Sensor</h3>
        <p style={{ fontSize: '24px', color: '#0056b3', margin: 0, fontWeight: 'bold' }}>
          {data.id_sensor ?? 'N/A'}
        </p>
      </div>
    </div>
  );
};

export default WeatherCards;