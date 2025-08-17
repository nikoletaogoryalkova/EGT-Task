import ProductCard from './ProductCard';
import styles from './Products.module.scss';

export default function Products() {
   return (
    <section className={styles.product}>
            <h2>Our Products</h2>
            <div className={styles.container}>
                <div className={styles.productCardWrapper}>
                    <ProductCard/>
                </div>
            </div>
        </section>
   );
 }