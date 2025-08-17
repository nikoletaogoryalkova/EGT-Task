// Style constants used throughout the application
export const STYLE_CLASSES = {
  // Common layout classes
  LAYOUT: {
    CONTAINER: 'container',
    WRAPPER: 'wrapper',
    SECTION: 'section',
  },

  // Component-specific classes
  COMPONENTS: {
    HEADER: {
      HEADER: 'header',
      NAV_CONTAINER: 'navContainer',
      NAV_MENU: 'navMenu',
      NAV_LIST: 'navList',
      NAV_ITEM: 'navItem',
      NAV_LINK: 'navLink',
    },
    
    THEME_TOGGLE: {
      BUTTON: 'themeToggleButton',
      ICON: 'themeIcon',
    },

    PRODUCTS: {
      PRODUCT_CARD: 'productCard',
      LABEL: 'label',
      IMAGE: 'productImage',
    },
  },

  // State classes
  STATES: {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    OPEN: 'open',
    CLOSED: 'closed',
    LOADING: 'loading',
    ERROR: 'error',
  },

  // Responsive breakpoints
  BREAKPOINTS: {
    MOBILE: 'mobile',
    TABLET: 'tablet',
    DESKTOP: 'desktop',
  },
};

// CSS custom properties (variables)
export const CSS_VARIABLES = {
  COLORS: {
    PRIMARY: 'var(--primary-color)',
    SECONDARY: 'var(--secondary-color)',
    BACKGROUND: 'var(--bg-color)',
    TEXT: 'var(--text-color)',
  },

  SPACING: {
    SMALL: 'var(--spacing-small)',
    MEDIUM: 'var(--spacing-medium)',
    LARGE: 'var(--spacing-large)',
  },

  TRANSITIONS: {
    FAST: 'var(--transition-fast)',
    NORMAL: 'var(--transition-normal)',
    SLOW: 'var(--transition-slow)',
  },
};
