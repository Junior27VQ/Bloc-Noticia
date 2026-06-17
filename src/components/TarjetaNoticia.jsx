import './TarjetaNoticia.css'

function TarjetaNoticia({ info }) {
    return (
        <div className="card">
            <div className="card-header">
                {/* Icono de nota nativo (SVG) */}
                <svg className="note-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                </svg>
                <h3>{info.title}</h3>
            </div>
            <p>{info.body}</p>
            <button className="btn-read">Leer más</button>
        </div>
    );
}
export default TarjetaNoticia;