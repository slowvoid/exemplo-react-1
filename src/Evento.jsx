function Evento({ onEnviarMensagem }) {
  const enviar = () => {
    onEnviarMensagem("Olá, este é um evento!");
  };

  return (
    <button onClick={() => enviar()}>Disparar evento</button>
  );
}

export default Evento;