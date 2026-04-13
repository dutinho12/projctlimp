export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { nome, phone } = req.body || {};
  if (!nome || !phone) return res.status(400).json({ error: 'Dados em falta' });

  try {
    const apiRes = await fetch('https://api.waymb.com/transactions/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client_id:     process.env.WAYMB_CLIENT_ID,
        client_secret: process.env.WAYMB_CLIENT_SECRET,
        account_email: process.env.WAYMB_ACCOUNT_EMAIL,
        amount:   12.97,
        method:   'mbway',
        currency: 'EUR',
        payer: {
          name:     nome,
          email:    'pagador@tiktokbonus.com',
          document: '000000000',
          phone:    phone,
        },
      }),
    });
    const data = await apiRes.json();
    return res.status(apiRes.status).json(data);
  } catch (err) {
    return res.status(502).json({ error: 'Erro: ' + err.message });
  }
}
