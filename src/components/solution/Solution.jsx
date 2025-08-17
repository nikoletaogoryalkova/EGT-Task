import styles from './Solution.module.scss';

export default function Solution() {
    return (
        <section className={styles.solution}>
            <div className={styles.solutionContainer}>
                <h2>Our Global Server Based Solution</h2>
            </div>
            <div className={styles.imageSolutionContainer}>
                    <img className="hidden-sm" src="https://picsum.photos/200/300?random=1" alt="Server Based Gaming"/>
                    <div className={styles.label}>
                        <div>
                            <h3>OCTOPUS</h3>
                            <p>Server Based Gaming</p>
                        </div>
                    </div>
                </div>
        </section>
    );
}