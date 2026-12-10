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
  ],
};
