/**
 * Semantic design tokens for the mobile app.
 *
 * These tokens mirror the naming conventions used in web artifacts (index.css)
 * so that multi-artifact projects share a cohesive visual identity.
 *
 * Replace the placeholder values below with values that match the project's
 * brand. If a sibling web artifact exists, read its index.css and convert the
 * HSL values to hex so both artifacts use the same palette.
 *
 * To add dark mode, add a `dark` key with the same token names.
 * The useColors() hook will automatically pick it up.
 */

const colors = {
  light: {
    // Legacy aliases (kept for backward compatibility)
    text: '#F5F8F7',
    tint: '#66D6C2',

    // Core surfaces
    background: '#0B1112',
    foreground: '#F5F8F7',

    // Cards / elevated surfaces
    card: '#111A1B',
    cardForeground: '#F5F8F7',

    // Primary action color (buttons, links, active states)
    primary: '#66D6C2',
    primaryForeground: '#071211',

    // Secondary / less-emphasis interactive surfaces
    secondary: '#182526',
    secondaryForeground: '#DCE8E6',

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: '#162021',
    mutedForeground: '#8EA4A1',

    // Accent highlights (badges, selected items, focus rings)
    accent: '#1B3A38',
    accentForeground: '#BFF4E9',

    // Destructive actions (delete, error states)
    destructive: '#F06E78',
    destructiveForeground: '#FFFFFF',

    // Borders and input outlines
    border: '#263637',
    input: '#263637',
  },

  // Border radius (in px). Sync from the sibling web artifact's --radius
  // CSS variable. This value applies to cards, buttons, inputs, and modals.
  radius: 8,
};

export default colors;
