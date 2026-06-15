import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar      from './components/Navbar.jsx';
import Footer      from './components/Footer.jsx';
import BetaModal   from './components/BetaModal.jsx';
import HomePage      from './pages/HomePage.jsx';
import FranquiciasPage from './pages/FranquiciasPage.jsx';
import NosotrosPage  from './pages/NosotrosPage.jsx';
import TorneosPage   from './pages/TorneosPage.jsx';
import ContactoPage  from './pages/ContactoPage.jsx';
import NotFoundPage  from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <BetaModal />
      <Navbar />
      <main style={{ minHeight: 'calc(100vh - 64px - 200px)' }}>
        <Routes>
          <Route path="/"             element={<HomePage />} />
          <Route path="/franquicias"  element={<FranquiciasPage />} />
          <Route path="/nosotros"     element={<NosotrosPage />} />
          <Route path="/torneos"      element={<TorneosPage />} />
          <Route path="/contacto"     element={<ContactoPage />} />
          <Route path="*"             element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
