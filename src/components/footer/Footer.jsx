import styles from './Footer.module.scss';
import footerData from "../../../data//footer.json";
import { COMPONENT_TEXTS, ASSET_URLS } from '../../constants';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerWrapper}>
                <ul className={styles.footerNavContainer}>
                    {footerData.map((item, index) => (
                        <li key={index} className={styles.navItem}>
                            <span>{item.title}</span>
                            {item.submenu && (
                                <ul className={styles.nav}>
                                    {item.submenu.map((submenu, subIndex) => (
                                        <li key={subIndex}>
                                            <a className={styles.navLink} href={submenu.url}>{submenu.title}</a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>

                <div className={styles.socialMedia}>
                    <a href="https://www.youtube.com/" target={"_blank"} rel={"noopener noreferrer"}>
                        <img src={ASSET_URLS.YOUTUBE_ICON} alt={COMPONENT_TEXTS.HERO.YOUTUBE_ALT} />
                    </a>
                    <span className={styles.divider}></span>
                    <a href="https://www.facebook.com/" target={"_blank"} rel={"noopener noreferrer"}>
                        <img src={ASSET_URLS.FACEBOOK_ICON} alt={COMPONENT_TEXTS.HERO.FACEBOOK_ALT} />
                    </a>
                </div>
            </div>

            <div className={styles.copyRight}>
                <p>&copy; 2024 Euro Games Technology All rights reserved.</p>
            </div>
        </footer>
    );
}