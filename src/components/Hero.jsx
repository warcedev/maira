export default function Hero() {
    return (
        <header style={{
            height: '75vh', marginTop: 60,
            background: "linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80') center/cover",
            display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center',
            color: 'white', textAlign: 'center'
        }}>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.5rem,6vw,4.5rem)', letterSpacing: 5 }}>
                BIENVENIDO
            </h1>
            <p style={{ fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: 3, fontWeight: 300 }}>
                Ramada By Wyndham Asunción Airport
            </p>
        </header>
    );
}