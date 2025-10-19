import { useState } from 'react';
import './App.css'
import MeuComponente from './MeuComponente';
import Painel from "./Painel"
import Evento from './Evento';

function App() {
  const [mensagem, setMensagem] = useState("Mensagem padrão");
  const onMensagemRecebida = (texto) => {
    setMensagem(texto);
  }

  return (
    <div>
      <h1>Olá, sou uma aplicação React!</h1>
      <p>{ mensagem }</p>
      <Evento onEnviarMensagem={onMensagemRecebida} />
    </div>
  );
}

export default App