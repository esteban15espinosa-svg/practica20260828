import { useState, useEffect } from 'react';

export function CryptoCasoB() {
  const [precio, setPrecio] = useState('Cargando...');
  const [timestamp, setTimestamp] = useState('-');
  const [contador, setContador] = useState(0);

  useEffect(() => {
    const ahora = new Date().toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      fractionalSecondDigits: 3
    });

    fetch('https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd')
      .then(res => res.json())
      .then(data => {
        setPrecio(`$${data.ethereum.usd} USD`);
        setTimestamp(ahora);
      })
      .catch(() => setPrecio('Límite de API alcanzado'));
  }, []); // <-- Array vacío

  return (
    <div>
      <h4>Caso B: Array Vacío (Ethereum)</h4>
      <p><strong>Precio Inicial:</strong> {precio}</p>
      <p>Último efecto: {timestamp}</p>
      <button onClick={() => setContador(c => c + 1)}>
        Provocar Re-render ({contador})
      </button>
    </div>
  );
}