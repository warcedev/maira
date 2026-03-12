import { useState } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicioSeccion from './components/ServicioSeccion';
import Mapa from './components/Mapa';
import WifiPortal from './components/WifiPortal';
import Modal from './components/Modal';
import Footer from './components/Footer';

const SUITES_ITEMS = [
  'WiFi de Alta Velocidad dedicado',
  'Escritorio de trabajo ergonómico',
  'Smart TV con cable y streaming',
  'Minibar y Cafetera de cortesía',
  'Aire acondicionado frío/calor individual',
];

const REST_ITEMS = [
  '<strong>Desayuno Buffet:</strong> 06:00 - 10:00 AM',
  '<strong>Room Service:</strong> 24 Horas',
  '<strong>Al Vuelo Bar:</strong> Tragos y Snacks hasta medianoche',
  'Cocina Internacional y Parrilla Paraguaya',
];

export default function App() {
  const [modalAbierto, setModalAbierto] = useState(null);

  return (
    <>
      <a href="https://wa.me/595981000000" target="_blank" style={{
        position: 'fixed', bottom: 30, right: 30, background: 'var(--whatsapp)',
        width: 60, height: 60, borderRadius: '50%', display: 'flex',
        justifyContent: 'center', alignItems: 'center', fontSize: 30,
        zIndex: 2000, textDecoration: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
      }}>📲</a>

      <Navbar />
      <Hero />

      <ServicioSeccion
        id="habitaciones"
        imagen="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1920&q=80"
        titulo="Habitaciones & Suites"
        descripcion="Elegancia y confort a pasos del aeropuerto. Habitaciones insonorizadas diseñadas para un descanso absoluto."
        btnTexto="Ver Especificaciones"
        onAbrir={() => setModalAbierto('suites')}
      />

      <ServicioSeccion
        id="restaurante"
        imagen="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80"
        titulo='Gastronomía "Al Vuelo"'
        descripcion="Sabores locales e internacionales con el sello de excelencia de Ramada. Disfrute de nuestra terraza y bar."
        btnTexto="Menú y Horarios"
        onAbrir={() => setModalAbierto('rest')}
      />

      <Mapa />
      <WifiPortal />

      {modalAbierto === 'suites' && (
        <Modal titulo="Habitaciones" items={SUITES_ITEMS} onCerrar={() => setModalAbierto(null)} />
      )}
      {modalAbierto === 'rest' && (
        <Modal titulo="Restaurante & Bar" items={REST_ITEMS} onCerrar={() => setModalAbierto(null)} />
      )}

      <Footer />
    </>
  );
}