import React from 'react';
import styles from './MainContent.module.scss';
import { Cards } from '../Cards/Cards.jsx';
import { useEffect, useState } from 'react';
import { Newsletter } from '../Newsletter/Newsletter.jsx';
import { PassCard } from '../PassCard/PassCard.jsx';
import { ExplorarAtracciones } from '../ExplorarAtracciones/ExplorarAtracciones.jsx';
export const MainContent = () => {
  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const hashtags = [
    '#ArgentinaAventura',
    '#ViveLaNaturaleza',
    '#ExploraArgentina',
    '#Patagonia',
    '#Andes',
    '#Mendoza',
    '#Salta',
    '#TierraDelFuego',
    '#TurismoSostenible',
  ];

  useEffect(() => {
    console.time('⏱️ Tiempo de renderizado MainContent');
    document.body.style.backgroundColor = '#0A1118';
    console.timeEnd('⏱️ Tiempo de renderizado MainContent');
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, []);

  const manejarClickHashtag = async (hashtag) => {

    setCargando(true);
    setError(null);
    setResultado(null);


    try {
      const res = await fetch("http://127.0.0.1:5001/migracion-react/us-central1/generarRecomendacion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hashtag }),
      });

      const data = await res.json();

      if (!res.ok) {

        console.log("Respuesta del servidor con error:", data);
        throw new Error(data.error || "Error en el servidor");
      }

      setResultado(data);
    } catch (err) {
      console.error("Detalle exacto del error:", err);
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className={styles.mainContent}>
      <h5 className={styles.mainTitle}>Descubrí nuestros destinos</h5>
      <h3 className={styles.mainSubtitle}>Explora la belleza de Argentina</h3>

      <p className={styles.mainText}>
        Explora glaciares milenarios, escala volcanes, navega por ríos caudalosos
        y descubre la rica biodiversidad de nuestros bosques. Con guías expertos
        y equipos de última generación, cada excursión es una oportunidad única
        para conectar con la naturaleza. Desde trekking en la Cordillera de los
        Andes hasta buceo en las aguas cristalinas de la Patagonia, te ofrecemos
        experiencias inolvidables en destinos únicos. ¡Reservá ahora y viví
        Argentina como nunca antes!
      </p>

      {/* <div className={styles.hashtagsContainer}>
        {hashtags.map((tag) => (
          <button
            key={tag}
            onClick={() => manejarClickHashtag(tag)}
            disabled={cargando}
            className={styles.hashtagButton}
          >
            {tag}
          </button>
        ))}
      </div> */}


      {/*   {cargando && <p className={styles.loadingText}>Consultando a Gemini...</p>}
      {error && <p className={styles.errorText}>{error}</p>} */}


      {/*        {resultado && (
  <div className={styles.tarjetaRecomendacion}>
    <button className={styles.btnCerrar} onClick={() => setResultado(null)}>×</button>
    <span className={styles.badgeIa}>Recomendación IA</span>
    <h3 className={styles.tituloRecomendacion}>📍 {resultado.lugar}</h3>
    
    {resultado.queryFotos && (
      <a 
        href={`https://unsplash.com/s/photos/${encodeURIComponent(resultado.queryFotos)}`}
        target="_blank" 
        rel="noopener noreferrer"
        className={styles.linkFotos}
      >
        🖼️ Ver fotos de alta resolución en Unsplash →
      </a>
    )}
  </div>
)} */}


      <div className={styles.destionationsBlock}>
        <PassCard />
        <Cards />
      </div>

      <h5 className={styles.mainFootertitle}>Descubrí Argentina con Wunderlust</h5>
      <h6 className={styles.mainFooterSubtitle}>
        Explorá nuevos destinos, descubrí lugares recomendados por otros
        viajeros y encontrá alojamientos y actividades que se adapten a vos.
        Armá tu itinerario y tené todo tu viaje organizado en un solo lugar.
      </h6>


      <div className={styles.closingBlock}>
        <ExplorarAtracciones />
        <Newsletter />
      </div>



    </div>
  );
};




