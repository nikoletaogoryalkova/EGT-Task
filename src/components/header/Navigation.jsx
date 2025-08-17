import { useState } from 'react';
import { IoClose, IoMenu, IoChevronDown } from "react-icons/io5";
import menuItems from "../../../data/menu.json";
import { COMPONENT_TEXTS, ASSET_URLS } from '../../constants';

import ThemeToggle from '../themeToggle/ThemeToggle';
import styles from './Header.module.scss';



export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    const firstMenuItems = menuItems.slice(0, menuItems.length - 3);
    const lastMenuItems = menuItems.slice(-3);

    return (
        <nav className={`${styles.navMenu} ${isOpen ? styles.active : ''}`}>
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={`${styles.navToggle} ${isOpen ? styles.open : ''}`}
                role="button"
                tabIndex={0}
                aria-label={isOpen ? COMPONENT_TEXTS.NAVIGATION.CLOSE_MENU : COMPONENT_TEXTS.NAVIGATION.MENU_TOGGLE}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        setIsOpen(!isOpen);
                    }
                }}
            >
                {isOpen
                    ? <IoClose className={styles.closeIcon} />
                    : <IoMenu className={styles.menuIcon} />
                }
            </div>

            <ul className={`${styles.navListLeft} ${isOpen ? styles.active : styles.inactive}`}>
                {firstMenuItems.map((item, index) => (
                    <li className={styles.navItem} key={index}>
                        <div className={styles.navLink}>
                            {item.title}
                            <IoChevronDown className={styles.downIcon} />
                        </div>
                        <ul className={styles.submenu}>
                            {item.submenu.map((subItem, subIndex) => (
                                <li className={styles.navItem} key={subIndex}>
                                    <a className={styles.navLink} href={subItem.url}>
                                        {subItem.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>

            <ul className={styles.navListRight}>
                {lastMenuItems.map((item, index) => (
                    <li className={styles.navItem} key={index}>
                        <a className={styles.navLink} href={item.url}>{item.title}</a>
                        {item.submenu && (
                            <ul className={styles.navList}>
                                {item.submenu.map((subItem, subIndex) => (
                                    <li className={styles.navItem} key={subIndex}>
                                        <a className={styles.navLink} href={subItem.url}>{subItem.title}</a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                ))}
                <li className={styles.language}>
                    <div>
                        <img src={ASSET_URLS.FLAG_ICON} alt={COMPONENT_TEXTS.NAVIGATION.FLAG_ALT} />
                        <span>{COMPONENT_TEXTS.NAVIGATION.LANGUAGE}</span>
                        <IoChevronDown />
                    </div>
                    <ThemeToggle />
                </li>
            </ul>
        </nav>
    );
}