
import { Header } from './components/Header/header';
import { Footer } from './components/Footer/footer';
import AppRoutes from './routes/AppRoutes';

import './App.css';

function App() {
  return (
    <div className="site-layout">

      {/* HEADER */}
      <Header />

      {/* CONTEÚDO DAS PÁGINAS */}
      <main className="site-content">
        <AppRoutes />
      </main>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default App;
