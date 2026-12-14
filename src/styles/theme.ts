export const theme = {
  colors: {
    // Primary Palette
    primary: "#1b3022",
    primaryLight: "#2c4a36",
    accentGreen: "#1b5e38",
    bgPrimary: "#faf9f5",
    bgSecondary: "#ffffff",
    bgMuted: "#f0f2f1",
    bgInput: "#ffffff",
    bgCard: "#ffffff",

    // Typography & Text
    textPrimary: "#1b3022",
    textSecondary: "#6b7c73",
    textMuted: "#8c9a92",
    textDark: "#333333",
    textLight: "#666666",
    textWhite: "#ffffff",

    // Functional & Feedback
    danger: "#d9534f",
    dangerLight: "#FBBCBC",
    success: "#2E7D32",
    successLight: "#dbfbbc",
    warning: "#e0a800",

    // Borders & Separators
    border: "#eae8e1",
    borderLight: "#eeeeee",
    borderSubtle: "#f9f9f9",

    // Overlays
    overlay: "rgba(0, 0, 0, 0.6)",
    overlayLight: "rgba(0, 0, 0, 0.3)",
  },

  typography: {
    fontSizes: {
      xs: 10,
      sm: 12,
      md: 14,
      base: 15,
      lg: 16,
      xl: 18,
      xxl: 20,
      header: 22,
      timer: 64,
    },
    fontWeights: {
      regular: "400" as const,
      medium: "500" as const,
      semiBold: "600" as const,
      bold: "bold" as const,
      extraBold: "800" as const,
    },
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    huge: 30,
  },

  radii: {
    sm: 8,
    md: 10,
    lg: 12,
    xl: 16,
    pill: 9999,
  },

  shadows: {
    card: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 5,
    },
    dropdown: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 5,
    },
  },
};
