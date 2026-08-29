import { useState, useEffect } from 'react';

export function CryptoCasoA() {
  const [forzarRender, setForzarRender] = useState(0);

  useEffect(() => {
    const ahora = new Date().toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      fractionalSecondDigits: 3
    });

    fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd')
      .then(res => res.json())
      .then(data => {
        console.log(`Caso A: Sin Array de Dependencias
          Último efecto: ${ahora} - Precio: $${data.bitcoin.usd} USD`);
      })
      .catch(() => console.log('Límite de API alcanzado'));
  }); // <-- Sin dependencias: se ejecuta siempre

  return (
    <div>
      <h4>Caso A: Sin Dependencias (Bitcoin)</h4>
      <button onClick={() => setForzarRender(f => f + 1)}>
        Forzar Render ({forzarRender})
      </button>
    </div>
  );
}