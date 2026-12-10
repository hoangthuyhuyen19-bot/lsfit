/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["gear","review"],
    guides: ["training","guide","nutrition"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Train Smarter at Home',
    heroFallbackDescription: 'Gear reviews, training plans and nutrition basics that actually work.',
    heroCtaText: 'Read The Guide',

    featuredEyebrow: 'Most Read',
    featuredTitle: 'Most Read This Week',

    destinationsEyebrow: 'Kit',
    destinationsTitle: 'Fitness Gear Reviews',
    destinationsSubtitle: 'Home gym equipment, tested and compared',

    guidesEyebrow: 'Train',
    guidesTitle: 'Training Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Fitness Articles',

    emptyStateTitle: 'Warming Up',
    emptyStateDescription: 'Fresh training guides are on the mat. Back shortly.',

    newsletterTitle: 'Get Fitter, Not Overwhelmed',
    newsletterDescription: 'Workouts, gear picks and nutrition basics',
  },
};
