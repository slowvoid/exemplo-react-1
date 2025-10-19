import { useState } from "react";

function Painel() {
  const [texto, setTexto] = useState("Olá");

  const alterarTexto = () => {
    setTexto("Valor alterado!");
  };

  const restaurar = () => {
    setTexto("Olá");
  };

  return (
    <>
      <p>
        { texto }
      </p>
      <button onClick={alterarTexto}>Clique aqui!</button>
      <button onClick={restaurar}>Restaurar</button>
    </>
  );
}

export default Painel;