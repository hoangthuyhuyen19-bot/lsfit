/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'LSFit',

  description: 'Fitness gear reviews, training guides and no-nonsense nutrition basics from LSFit.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://lsfit.co.uk',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Gear Reviews',
      slug: 'gear-reviews',
      description: 'Training gear reviewed under real load',
    },
    {
      id: 'category-2',
      name: 'Best Fitness Picks',
      slug: 'best-fitness-picks',
      description: 'Top training picks by goal and budget',
    },
    {
      id: 'category-3',
      name: 'Training Guides',
      slug: 'training-guides',
      description: 'Programmes that survive contact with real life',
    },
    {
      id: 'category-4',
      name: 'Gear Head-to-Head',
      slug: 'gear-head-to-head',
      description: 'Fitness equipment compared spec for spec',
    },
    {
      id: 'category-5',
      name: 'Mobility Guides',
      slug: 'mobility-guides',
      description: 'Mobility work that earns its time',
    },
  ],
};

/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
