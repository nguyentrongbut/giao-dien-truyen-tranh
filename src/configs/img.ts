const baseUrlImg = `/img`;
const faviconUrl = `/favicon`;
const iconUrl = `/icons`;

export const CONFIG_IMG = {
    FAVICON: `${faviconUrl}/favicon.ico`,
    FAVICON_16: `${faviconUrl}/favicon-16x16.png`,
    FAVICON_32: `${faviconUrl}/favicon-32x32.png`,
    ICON_APPLE: `${iconUrl}/apple-icon-180x180.png`,
    EMPTY: `${baseUrlImg}/empty.webp`,
    NOT_FOUND: `${baseUrlImg}/notfound.webp`,
    PAGE: `${baseUrlImg}/page.png`,
} as const;