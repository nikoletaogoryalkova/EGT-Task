import styles from './Header.module.scss';
import Navigation from './Navigation';
import { COMPONENT_TEXTS, ASSET_URLS } from '../../constants';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.navContainer}>
                <a href="/">
                    <img src={ASSET_URLS.LOGO} alt={COMPONENT_TEXTS.HEADER.LOGO_ALT} />
                </a>
                
                <Navigation />
            </div>
        </header>
    );
}