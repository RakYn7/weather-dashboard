const SUPABASE_URL = 'https://xpqfbegmspildvauinlh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_yxLTg9L913FIyF2r015oig_7ksmXC3A'; 

export const getSensorData = async () => {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/DataSensor?select=*&order=created_at.desc&limit=100`, {
      method: 'GET',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      }
    });
    if (!response.ok) throw new Error('Error al obtener datos');
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};
