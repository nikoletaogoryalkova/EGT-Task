import styles from './Info.module.scss';


export default function InfoCard({ image, src, alt, title, text, date, description }) {
    return (
        <article className={styles.infoCards}>
            <div className={styles.iconWrapper}>
                <div className={styles.infoContainer}>
                <img src={src} alt={alt} />
                <h3>{title}</h3>
                </div>
            </div>
            <img className={styles.infoImg} src={image} alt={alt} />
            <h4>{text}</h4>
            <span>{date}</span>
            <p className={styles.description}>{description}</p>
            <button>Read more</button>
        </article>
    );
}