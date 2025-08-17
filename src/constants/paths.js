// Path constants used throughout the application
export const PATHS = {
  // Asset paths
  ASSETS: {
    LOGOS: '/assets/logos',
    ICONS: '/assets/icons',
    FONTS: '/assets/fonts',
  },

  // Navigation paths
  NAVIGATION: {
    HOME: '/',
    PRODUCTS: '/products',
    ABOUT: '/about',
    CONTACT: '/contact',
  },

  // Data paths
  DATA: {
    MENU: '../../../data/menu.json',
    PRODUCTS: '../../../data/product.json',
    INFO: '../../../data/info.json',
    SLIDER: '../../../data/slider.json',
    FOOTER: '../../../data/footer.json',
  },
};

// Full asset URLs
export const ASSET_URLS = {
  LOGO: `${PATHS.ASSETS.LOGOS}/app-logo.svg`,
  FLAG_ICON: `${PATHS.ASSETS.ICONS}/flag.svg`,
  LIGHT_MODE_ICON: `${PATHS.ASSETS.ICONS}/app-light-mode.svg`,
  DARK_MODE_ICON: `${PATHS.ASSETS.ICONS}/app-dark-mode.svg`,
  YOUTUBE_ICON: `${PATHS.ASSETS.ICONS}/youtube.svg`,
  FACEBOOK_ICON: `${PATHS.ASSETS.ICONS}/facebook.svg`,
};
