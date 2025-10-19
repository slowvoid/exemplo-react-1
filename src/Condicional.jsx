import { useState } from "react";
import "./Condicional.css";

function Condicional() {
  const [desabilitado, setDesabilitado] = useState(true);
  const [visivel, setVisivel] = useState(true);

  const elementoEscondido = (
    <div className="margem-30">
      <p>Estou visível!</p>
    </div>
  );

  return (
    <>
      <p>Estado do botão: { desabilitado ? "Desabilitado" : "Habilitado" }</p>
      <button disabled={desabilitado} onClick={() => alert('Click do botão!')}>Botão</button>
      <br />
      <button className="margem-30" onClick={() => setDesabilitado(!desabilitado)}>Alternar estado</button>
      <hr />
      { visivel ? elementoEscondido : null }
      <button onClick={() => setVisivel(!visivel)}>{ visivel ? "Esconder" : "Mostrar" }</button>
    </>
  );
}

export default Condicional;

