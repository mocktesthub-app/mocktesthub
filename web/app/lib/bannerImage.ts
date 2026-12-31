// Shared by the home page (server preload) and the banner carousel, so both ask for the
// very same optimized image URLs and the preloaded file is the one the banner shows.
export const BANNER_IMAGE_SIZES = '(max-width: 640px) 100vw, 90vw';
export const bannerImageSrc = (url: string) => url.trim().replace(/^http:\/\//i, 'https://');
