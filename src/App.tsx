
import { BrowserRouter } from 'react-router-dom';

import { Header } from './Componentes/Header/header';
import { Footer } from './Componentes/Footer/footer';
import AppRoutes from './routes/AppRoutes';

import './App.css';

function App() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  );
}

export default App;
