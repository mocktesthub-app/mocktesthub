import { unstable_cache } from 'next/cache';
import { prisma } from './prisma';
import { NOTICES_TAG, NOTICES_REVALIDATE_S } from './sharedCache';
import type { Notice } from '../AuthContext';

// The home-page banners (notices with an image), sent with the page's HTML so the
// banner no longer waits for the 1 MB bootstrap request. Same order as the browser
// sorts notices (AuthContext sortNotices), so nothing jumps when bootstrap arrives.
// Cleared together with the notices list (NOTICES_TAG) whenever a notice changes.
async function buildHomeBanners(): Promise<Notice[]> {
  const rows = await prisma.notice.findMany({
    where: { imageUrl: { not: null }, NOT: { imageUrl: '' } },
    select: {
      id: true, title: true, titleHi: true, date: true, publishDate: true,
      type: true, category: true, url: true, imageUrl: true,
    },
    take: 30,
    orderBy: { createdAt: 'desc' },
  });
  return rows
    .filter(n => (n.imageUrl || '').trim() !== '')
    .map(n => ({
      id: n.id,
      title: n.title,
      titleHi: n.titleHi || undefined,
      date: n.date,
      publishDate: n.publishDate,
      type: n.type,
      category: n.category as Notice['category'],
      url: n.url || undefined,
      imageUrl: n.imageUrl || undefined,
    }))
    .sort((a, b) => {
      const dateA = a.publishDate || '';
      const dateB = b.publishDate || '';
      if (dateA !== dateB) return dateB.localeCompare(dateA);
      return b.id.localeCompare(a.id);
    });
}

const readHomeBanners = unstable_cache(buildHomeBanners, ['home-banners-v1'], {
  tags: [NOTICES_TAG], revalidate: NOTICES_REVALIDATE_S,
});

/** Never throws: without the database the page still renders (banners then come from bootstrap). */
export async function getHomeBanners(): Promise<Notice[]> {
  try {
    return await readHomeBanners();
  } catch (err) {
    console.warn('getHomeBanners failed:', (err as Error)?.message);
    return [];
  }
}
