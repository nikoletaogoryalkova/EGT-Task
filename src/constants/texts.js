// Common text constants used throughout the application
export const COMMON_TEXTS = {
  // Loading states
  LOADING: {
    PRODUCTS: 'Loading products...',
    GENERAL: 'Loading...',
  },

  // Theme related
  THEME: {
    TOGGLE: 'Toggle Theme',
    SWITCH_TO_LIGHT: 'Switch to light mode',
    SWITCH_TO_DARK: 'Switch to dark mode',
  },

  // Navigation
  NAVIGATION: {
    LOGO_ALT: 'Logo EGT DIGITAL',
    FLAG_ALT: 'flag',
    LANGUAGE: 'EN',
  },

  // Accessibility
  ACCESSIBILITY: {
    MENU_TOGGLE: 'Toggle navigation menu',
    CLOSE_MENU: 'Close navigation menu',
  },

  // Error messages
  ERRORS: {
    NO_PRODUCTS: 'No products available',
    LOADING_FAILED: 'Failed to load data',
  },

  // Page titles and headings
  TITLES: {
    MAIN_TITLE: 'Your Best Gaming Experience',
    APP_TITLE: 'EGT Task',
  },

  // URLs and paths
  PATHS: {
    HOME: '/',
    ASSETS: '/assets',
  },
};

// Component-specific text constants
export const COMPONENT_TEXTS = {
  HEADER: {
    LOGO_ALT: COMMON_TEXTS.NAVIGATION.LOGO_ALT,
  },
  
  NAVIGATION: {
    FLAG_ALT: COMMON_TEXTS.NAVIGATION.FLAG_ALT,
    LANGUAGE: COMMON_TEXTS.NAVIGATION.LANGUAGE,
    MENU_TOGGLE: COMMON_TEXTS.ACCESSIBILITY.MENU_TOGGLE,
    CLOSE_MENU: COMMON_TEXTS.ACCESSIBILITY.CLOSE_MENU,
  },
  
  THEME_TOGGLE: {
    TOGGLE_ALT: COMMON_TEXTS.THEME.TOGGLE,
    LIGHT_MODE_LABEL: COMMON_TEXTS.THEME.SWITCH_TO_LIGHT,
    DARK_MODE_LABEL: COMMON_TEXTS.THEME.SWITCH_TO_DARK,
  },

  PRODUCTS: {
    LOADING: COMMON_TEXTS.LOADING.PRODUCTS,
    NO_PRODUCTS: COMMON_TEXTS.ERRORS.NO_PRODUCTS,
  },

  HERO: {
    YOUTUBE_ALT: 'YouTube',
    FACEBOOK_ALT: 'Facebook',
  },
};
