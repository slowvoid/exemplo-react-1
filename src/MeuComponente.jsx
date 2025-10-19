import { useState } from "react";

function MeuComponente() {
  // variaveis de estado e outros controles lógicos
  let valorDinamico = "Sou um valor"; // É renderizado, mas alterações nessa variável não tem efeito prático
  const [valorNoEstado, setValor] = useState("Sou um valor no estado"); // Valor alterado através da função 'setValor' são exibidas
  const [entrada, setEntrada] = useState("valor-inicial");

  const alteraValor = (valor) => {
    setValor(valor);
    console.log(`Valor atual: ${valorNoEstado}`);
  };

  return (
    <>
      <h1>Retornar template</h1>
      <p>{ valorDinamico }</p>
      <button onClick={() => valorDinamico = "Outro valor"}>Alterar 'valorDinamico'</button>
      <p>{ valorNoEstado }</p>
      {/* <button onClick={() => setValor("Valor no estado foi alterado")}>Alterar 'valorNoEstado'</button> */}
      <button onClick={() => alteraValor("Valor no estado foi alterado")}>Alterar 'valorNoEstado'</button>
      <p>{ entrada }</p>
      <input type="text" value={entrada} onChange={(e) => setEntrada(e.target.value)} />
    </>
  );
}

export default MeuComponente;