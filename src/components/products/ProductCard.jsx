import styles from './Products.module.scss';
import { COMPONENT_TEXTS } from '../../constants';
import productData from "../../../data/product.json";

export default function ProductCard() {
    if (!productData || productData.length === 0) {
        return <div>{COMPONENT_TEXTS.PRODUCTS.LOADING}</div>;
    }

    return (
        <>
            {productData.map((product, index) => (
                <article key={index} className={styles.productCard}>
                    <img src={product.image} alt={product.alt} />
                    <div className={styles.label}>{product.title}</div>
                </article>
            ))}
        </>
    );
}