export default function ServicioSeccion({ id, imagen, titulo, descripcion, btnTexto, onAbrir }) {
    return (
        <section id={id} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: 80 }}>
            <div style={{ width: '100%', height: 550, backgroundImage: `url('${imagen}')`, backgroundSize: 'cover', backgroundPosition: 'center', marginBottom: 35 }} />
            <div style={{ textAlign: 'center', maxWidth: 850, padding: '0 25px' }}>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.5rem', marginBottom: 20 }}>{titulo}</h2>
                <p style={{ color: '#555', marginBottom: 30, fontSize: '1.1rem', lineHeight: 1.8 }}>{descripcion}</p>
                <button onClick={onAbrir} style={{
                    padding: '15px 45px', background: 'transparent',
                    border: '2px solid var(--dorado)', color: 'var(--dorado)',
                    textTransform: 'uppercase', fontWeight: 600, cursor: 'pointer',
                    letterSpacing: 1, transition: '0.4s', fontFamily: 'Montserrat'
                }}
                    onMouseOver={e => { e.target.style.background = 'var(--dorado)'; e.target.style.color = 'white'; }}
                    onMouseOut={e => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--dorado)'; }}>
                    {btnTexto}
                </button>
            </div>
        </section>
    );
}