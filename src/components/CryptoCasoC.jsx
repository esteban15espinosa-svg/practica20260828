import { useState, useEffect } from 'react';

export function CryptoCasoC() {
  const [crypto, setCrypto] = useState('solana');
  const [precio, setPrecio] = useState('Cargando...');
  const [timestamp, setTimestamp] = useState('-');
  const [contador, setContador] = useState(0);

  useEffect(() => {
    const ahora = new Date().toLocaleTimeString('es-ES', 
        {
      hour: '2-digit', minute: '2-digit',
      second: '2-digit', fractionalSecondDigits: 3
    });
  setPrecio('Actualizando...');
    fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${crypto}&vs_currencies=usd`)
      .then(res => res.json())
      .then(data => {
        setPrecio(`$${data[crypto].usd} USD`);
        setTimestamp(ahora);
      })
      .catch(() => setPrecio('Límite de API alcanzado'));
  }, [crypto]); // <-- Solo reacciona a cambios en `crypto`
 return (
    <div>
      <h4>Caso C: Con Dependencias Específicas</h4>
      <p><strong>{crypto.toUpperCase()}:</strong> {precio}</p>
      <p>Último efecto: {timestamp}</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => setCrypto('solana')}>Ver Solana</button>
          <button onClick={() => setCrypto('ripple')}>Ver Ripple (XRP)</button>
        </div>
      </div>

      <button onClick={() => setContador(c => c + 1)}>
        Modificar Otro Estado ({contador})
      </button>
    </div>
  );
}