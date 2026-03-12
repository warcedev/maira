export default function Navbar() {
    return (
        <nav style={{
            position: 'fixed', top: 0, width: '100%',
            background: 'rgba(255,255,255,0.98)', padding: '10px 40px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            zIndex: 1000, boxShadow: '0 2px 15px rgba(0,0,0,0.1)'
        }}>
            <img src="https://1000logos.net/wp-content/uploads/2020/02/Ramada-Logo.jpg" alt="Ramada" style={{ height: 50 }} />
            <div style={{ display: 'flex', gap: 20 }}>
                {['#habitaciones', '#restaurante', '#ubicacion', '#wifi-portal'].map((href, i) => (
                    <a key={i} href={href} style={{
                        textDecoration: 'none', color: 'var(--oscuro)',
                        textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 600
                    }}>
                        {['Habitaciones', 'Restaurante', 'Ubicación', 'WiFi'][i]}
                    </a>
                ))}
            </div>
        </nav>
    );
}