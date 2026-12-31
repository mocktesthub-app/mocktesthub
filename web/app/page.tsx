import { preload } from 'react-dom';
import { getImageProps } from 'next/image';
import HomeClient from './HomeClient';
import { getHomeBanners } from './lib/homeBanners';
import { BANNER_IMAGE_SIZES, bannerImageSrc } from './lib/bannerImage';

// The page itself is static; it is rebuilt at most every 5 minutes, and at once when a
// notice changes (the banner data shares the notices cache tag).
export const revalidate = 300;

export default async function Home() {
  const banners = await getHomeBanners();

  // PERF: start downloading the first banner together with the page's JavaScript,
  // instead of after the page has loaded and asked for the notices list.
  const first = banners[0]?.imageUrl;
  if (first) {
    const { props } = getImageProps({ src: bannerImageSrc(first), alt: '', fill: true, sizes: BANNER_IMAGE_SIZES });
    preload(props.src, { as: 'image', imageSrcSet: props.srcSet, imageSizes: props.sizes, fetchPriority: 'high' });
  }

  return <HomeClient initialBanners={banners} />;
}
