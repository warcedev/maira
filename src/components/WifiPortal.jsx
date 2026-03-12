export default function WifiPortal() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Validando credenciales... Bienvenido.');
    };
    return (
        <section id="wifi-portal" style={{ background: 'var(--oscuro)', color: 'white', padding: '100px 20px', textAlign: 'center' }}>
            <div style={{
                maxWidth: 450, margin: '0 auto', border: '1px solid var(--dorado)',
                padding: '50px 30px', background: 'rgba(255,255,255,0.03)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', marginBottom: 10 }}>WiFi Premium</h3>
                <p style={{ color: 'var(--dorado)', letterSpacing: 2, fontSize: '0.8rem', marginBottom: 30 }}>ACCESO EXCLUSIVO PARA HUÉSPEDES</p>
                <form onSubmit={handleSubmit}>
                    {['Número de Habitación', 'Apellido del Titular'].map((ph, i) => (
                        <input key={i} type="text" placeholder={ph} required style={{
                            width: '100%', padding: 16, margin: '12px 0',
                            background: '#252525', border: '1px solid #444',
                            color: 'white', fontFamily: 'Montserrat', display: 'block'
                        }} />
                    ))}
                    <input type="email" placeholder="Email (Factura Digital)" required style={{
                        width: '100%', padding: 16, margin: '12px 0',
                        background: '#252525', border: '1px solid #444',
                        color: 'white', fontFamily: 'Montserrat', display: 'block'
                    }} />
                    <button type="submit" style={{
                        width: '100%', padding: 16, background: 'var(--dorado)',
                        border: 'none', color: 'white', fontWeight: 'bold',
                        cursor: 'pointer', marginTop: 25, textTransform: 'uppercase',
                        letterSpacing: 2, fontFamily: 'Montserrat'
                    }}>CONECTAR AHORA</button>
                </form>
            </div>
        </section>
    );
}