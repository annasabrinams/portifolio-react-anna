export default function Projetos() {
  // Array de objetos com seus projetos
  const meusProjetos = [
    { id: 1, titulo: "Dashboard Financeiro", desc: "Análise de dados com Excel e Power BI." },
    { id: 2, nome: "Mapeamento de Processos", desc: "Otimização de fluxos na Fisio Associados." },
    { id: 3, nome: "Portfólio React", desc: "Migração de HTML puro para componentes React." }
  ];

  return (
    <section style={{ padding: '20px' }}>
      <h2>Meus Projetos</h2>
      <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        {meusProjetos.map((proj) => (
          <div key={proj.id} style={{ border: '1px solid #333', padding: '15px', width: '250px' }}>
            <h3>{proj.titulo || proj.nome}</h3>
            <p>{proj.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}