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
      name: 'Fitness Gear Reviews',
      slug: 'gear-reviews',
      description: 'Fitness Gear Reviews articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Training Guides',
      slug: 'training-guides',
      description: 'Training Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Nutrition Basics',
      slug: 'nutrition',
      description: 'Nutrition Basics articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Mobility & Stretching',
      slug: 'mobility-guides',
      description: 'Mobility & Stretching articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Fitness Myths Debunked',
      slug: 'fitness-myths',
      description: 'Fitness Myths Debunked articles and buying advice',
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
