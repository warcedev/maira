export default function Mapa() {
    return (
        <section id="ubicacion" style={{ padding: '80px 0', textAlign: 'center' }}>
            <div style={{ maxWidth: 850, margin: '0 auto', padding: '0 25px' }}>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.5rem', marginBottom: 20 }}>Ubicación Estratégica</h2>
                <p style={{ color: '#555', fontSize: '1.1rem', lineHeight: 1.8 }}>
                    Ruta General Aquino, Luque. A solo 2 minutos del Aeropuerto Internacional Silvio Pettirossi.
                </p>
            </div>
            <div style={{ width: '100%', height: 450, marginTop: 40, borderTop: '4px solid var(--dorado)' }}>
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.2036220815!2d-57.5191838!3d-25.2637775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da59146529739%3A0x67341352e8006e8e!2sRamada%20Encore%20by%20Wyndham%20Asuncion!5e0!3m2!1ses!2spy!4v1710260000000!5m2!1ses!2spy"
                    width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                />
            </div>
        </section>
    );
}