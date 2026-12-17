import { useState } from 'react';

function Test() {

  const [valeur, setValeur] = useState(1);

  return (
    <div className="carte-plat"
    onClick={() => setValeur(valeur + 1)} >
      Valeur : {valeur}
    </div>
  );
}

export default Test;