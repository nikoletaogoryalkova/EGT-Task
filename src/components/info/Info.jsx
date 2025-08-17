import styles from './Info.module.scss';
import infoData from "../../../data/info.json";
import InfoCard from './InfoCard';

export default function Info() {
    return (
        <section className={styles.info}>
            <div className={styles.container}>
                <div className={styles.infoCardWrapper}>
                    {infoData.map((card, index) =>
                        <InfoCard key={index} title={card.title} src={card.src} image={card.image} alt={card.alt}
                            text={card.text} date={card.date} description={card.description} />
                    )}
                </div>
            </div>
        </section>
    );
}