import styles from './Destinos.module.scss';
import { destino } from './data';

export const DestinosCards = () => {

    const handleClick = () => {
        console.log("estoy presionando el btn")
    }

    return (
        <div className={styles.cardsContainer}>
            {destino.map((item) => (
                <div key={item.id} className={styles.destinoCard}>
                    <img src={item.imagen} alt={item.titulo} className={styles.destinoCardImage} />
                    <div className={styles.cardBadge}>{item.badge}</div>
                    <div className={styles.cardContent}>                
                    <p className={styles.destinoCardTitle}>{item.titulo}</p>
                    <p className={styles.destinoCardDescripcion}>{item.descripcion}</p>
                        <button type='button' onClick={handleClick} className={styles.btnDestinos} >Explorar</button>
                    </div>
                </div>
            ))}
        </div>
    );
};