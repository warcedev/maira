export default function Modal({ id, titulo, items, onCerrar }) {
    return (
        <div onClick={(e) => e.target === e.currentTarget && onCerrar()} style={{
            position: 'fixed', zIndex: 9999, left: 0, top: 0, width: '100%', height: '100%',
            background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
            <div style={{ background: 'white', padding: 45, width: '90%', maxWidth: 600, position: 'relative' }}>
                <span onClick={onCerrar} style={{ position: 'absolute', right: 20, top: 15, fontSize: 30, cursor: 'pointer', color: '#999' }}>&times;</span>
                <h3 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--dorado)', marginBottom: 25, fontSize: '2rem' }}>{titulo}</h3>
                <ul style={{ listStyle: 'none', textAlign: 'left' }}>
                    {items.map((item, i) => (
                        <li key={i} style={{ padding: '12px 0', borderBottom: '1px solid #eee', color: '#444' }}>
                            <span style={{ color: 'var(--dorado)', fontWeight: 'bold', marginRight: 15 }}>•</span>
                            <span dangerouslySetInnerHTML={{ __html: item }} />
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}