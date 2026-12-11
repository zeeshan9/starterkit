// here's what metrics usually includes:

// Spacing: Defined values for padding, margin, and gaps between elements. This could include small, medium,
//  and large spacing options.
// Font Sizes: Standard sizes for text elements, ensuring that typography remains consistent.
// Icon Sizes: Sizes for icons used throughout the app to ensure they are uniformly scaled.
// Border Radius: Standardized values for border radius to be used on buttons, input fields, cards, etc.
// Screen Dimensions: Often includes the dimensions of the screen which can be used for responsive design,
//  like widths or breakpoints.

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidEmail = (email: string): boolean => EMAIL_REGEX.test(email);

export const isNotEmpty = (value: string): boolean => value.trim().length > 0;
