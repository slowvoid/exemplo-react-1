import "./Lista.css";

function Lista() {
  const alunos = [
    { id: 1, nome: "Aluno 1", email: "aluno1@example.net" },
    { id: 2, nome: "Aluno 2", email: "aluno2@example.net" },
    { id: 3, nome: "Aluno 3", email: "aluno3@example.net" },
    { id: 4, nome: "Aluno 4", email: "aluno4@example.net" },
  ];

  return (
    <table>
      <thead>
        <tr>
          { Object.keys(alunos[0]).map((h, i) => {
            return (<td key={i}>{ h }</td>)
          })}
        </tr>
      </thead>
      <tbody>
        { alunos.map(a => {
          return (
            <tr key={a.id}>
              <td>{ a.id }</td>
              <td>{ a.nome }</td>
              <td>{ a.email }</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  );
}

export default Lista;