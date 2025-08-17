import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import styles from './Hero.module.scss';
import { ASSET_URLS, PATHS, COMPONENT_TEXTS } from '../../constants';

import sliderData from "../../../data/slider.json";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop
        className={styles.heroSlider}
      >
        {sliderData.map((slide, index) => (
          <SwiperSlide key={index}>
            <img src={slide.src} alt={slide.alt} className={styles.heroImage} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className={styles.overlay}>
        <h1>
          <span className={styles.firstLine}><span className={styles.firstWord}>Your </span>Best </span>
          Gaming Experience</h1>
        <div className={styles.social}>
          <a href="https://www.youtube.com/" target={"_blank"} rel={"noopener noreferrer"}>
            <img src={ASSET_URLS.YOUTUBE_ICON} alt={COMPONENT_TEXTS.HERO.YOUTUBE_ALT} />
          </a>
          <span className={styles.divider}></span>
          <a href="https://www.facebook.com/" target={"_blank"} rel={"noopener noreferrer"}>
            <img src={ASSET_URLS.FACEBOOK_ICON} alt={COMPONENT_TEXTS.HERO.FACEBOOK_ALT} />
          </a>
        </div>
      </div>
    </section>
  );
}