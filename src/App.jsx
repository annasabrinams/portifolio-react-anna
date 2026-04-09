import Sobre from './components/Sobre'
import Projetos from './components/Projetos'

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '900px', margin: '0 auto' }}>
      <header style={{ textAlign: 'center', padding: '40px 0' }}>
        <h1>Portfólio Profissional - Anna Sabrina</h1>
      </header>
      
      <main>
        <Sobre />
        <Projetos />
      </main>

      <footer style={{ textAlign: 'center', marginTop: '50px' }}>
        <p>© 2026 - Teresina, Piauí</p>
      </footer>
    </div>
  )
}

export default App