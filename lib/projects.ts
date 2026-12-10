export type Screenshot = {
  src: string
  alt: string
  /** phone/desktop get a drawn device frame; framed (4:5) and card (1:1) images already include their own. */
  kind: 'phone' | 'desktop' | 'framed' | 'card'
}

export type Project = {
  slug: string
  index: string
  name: string
  subtitle: string
  version?: string
  description: string
  accent: string
  /** optional second theme colour, used for gradients */
  accent2?: string
  platforms: string[]
  features: string[]
  tech: string[]
  githubUrl?: string
  status?: string
  apkUrl?: string
  downloadUrl?: string
  storeUrl?: string
  logo?: string
  visual: 'dual-phone' | 'phone-duo' | 'product-image'
  heroImage?: { src: string; alt: string; width: number; height: number }
  /** optional separate image for the compact project card on the home page */
  cardImage?: { src: string; alt: string; width: number; height: number }
  screenshots: Screenshot[]
  caseStudy: {
    overview: string
    problem: string
    idea: string
    built: string[]
    featureDetails: { title: string; description: string }[]
    designProcess: { step: string; description: string }[]
    challenges: { title: string; description: string }[]
    learnings: string[]
  }
}

// Replace screenshot files in /public/projects/<slug>/ with real captures.
// If you switch to .png/.jpg, update the `src` paths below.
export const projects: Project[] = [
  {
    slug: 'recall',
    index: '01',
    name: 'Recall',
    version: '2.0',
    apkUrl: 'https://github.com/SeNsXD/Recall/releases/tag/v2.0',
    subtitle: 'Your Second Memory',
    description: 'Save what matters. Find it when you need it.',
    accent: 'oklch(0.78 0.12 250)',
    accent2: 'oklch(0.97 0.01 250)',
    logo: '/projects/recall/recall-v2-icon.png',
    githubUrl: 'https://github.com/SeNsXD/Recall',
    platforms: ['Android'],
    features: ['Receipts', 'Collections', 'Reminders', 'Sticky Notes', 'Captures', 'Documents', 'Commitments', 'Google Drive Backup'],
    tech: [],
    visual: 'product-image',
    heroImage: { src: '/projects/recall/recall-v2-hero-art.jpg', alt: 'Recall 2.0 app screens with its updated blue and violet visual identity', width: 1920, height: 1080 },
    cardImage: { src: '/projects/recall/recall-v2-hero-art.jpg', alt: 'Recall 2.0 updated app screens', width: 1920, height: 1080 },
    screenshots: [
      { src: '/projects/recall/recall-v2-home.jpg', alt: 'Recall home dashboard with spending summary and recent receipts', kind: 'framed' },
      { src: '/projects/recall/recall-v2-library.jpg', alt: 'Recall library with organized memory collections', kind: 'framed' },
      { src: '/projects/recall/recall-v2-reminders.jpg', alt: 'Recall reminders screen with scheduled alerts', kind: 'framed' },
      { src: '/projects/recall/recall-v2-drive-backup.jpg', alt: 'Recall Google Drive backup controls', kind: 'framed' },
      { src: '/projects/recall/recall-v2-sticky-notes.jpg', alt: 'Recall sticky notes with saved thoughts', kind: 'framed' },
      { src: '/projects/recall/recall-v2-captures.jpg', alt: 'Recall captures screen with saved images', kind: 'framed' },
      { src: '/projects/recall/recall-v2-documents.jpg', alt: 'Recall documents collection', kind: 'framed' },
      { src: '/projects/recall/recall-v2-commitments.jpg', alt: 'Recall commitments and payment reminders', kind: 'framed' },
      { src: '/projects/recall/recall-v2-legacy-backup.jpg', alt: 'Recall legacy backup and restore screen', kind: 'framed' },
    ],
    caseStudy: {
      overview: 'Recall brings notes, receipts, reminders, documents and other everyday details into one place.',
      problem: 'An idea, a file or the place you left something can be easy to forget. Keeping those details across different apps makes them harder to find.',
      idea: 'Give those small details a home. Save them as they happen and return to them when you need them.',
      built: [],
      featureDetails: [],
      designProcess: [],
      challenges: [
        { title: 'Many kinds of memories', description: 'Receipts, notes, documents and reminders need distinct places while still feeling like one product. Collections keep them easy to find.' },
        { title: 'Quick capture', description: 'A useful memory should be easy to save and return to. The updated home and captures screens bring common actions forward.' },
        { title: 'Visible backup state', description: 'Backup needs clear feedback. The screens bring backup options and restore information together.' },
      ],
      learnings: [],
    },
  },
  {
    slug: 'gymbros',
    index: '02',
    name: 'GymBros',
    subtitle: 'Android Fitness & Workout Tracking App',
    version: 'Arctic 4.0',
    description:
      'A complete fitness companion designed around fast workout logging, progress tracking and a premium distraction-free experience.',
    accent: 'oklch(0.70 0.17 255)',
    accent2: 'oklch(0.86 0.17 150)',
    platforms: ['Android'],
    features: [
      'Workout Tracking',
      'Strength & Cardio',
      'Progress Tracking',
      'Hydration',
      'Spotify Integration',
      'Cloud Backup',
      'Themes',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Spotify API'],
    githubUrl: 'https://github.com/SeNsXD/GymBros',
    apkUrl: 'https://github.com/SeNsXD/GymBros/releases/tag/Stable-build',
    visual: 'dual-phone',
    logo: '/projects/gymbros/gymbros-app-icon.png',
    screenshots: [
      { src: '/projects/gymbros/gymbros-home.webp', alt: 'GymBros UI 2.0 home screen', kind: 'phone' },
      { src: '/projects/gymbros/gymbros-now-playing.webp', alt: 'GymBros UI 2.0 now playing screen', kind: 'phone' },
      { src: '/projects/gymbros/gymbros-water.webp', alt: 'GymBros UI 2.0 water tracking screen', kind: 'phone' },
      { src: '/projects/gymbros/gymbros-workout.webp', alt: 'GymBros UI 2.0 workout screen', kind: 'phone' },
      { src: '/projects/gymbros/gymbros-performance.webp', alt: 'GymBros UI 2.0 performance screen', kind: 'phone' },
      { src: '/projects/gymbros/gymbros-past-workouts.webp', alt: 'GymBros UI 2.0 past workouts screen', kind: 'phone' },
      { src: '/projects/gymbros/gymbros-add-exercise.webp', alt: 'GymBros UI 2.0 add exercise screen', kind: 'phone' },
      { src: '/projects/gymbros/gymbros-progress.webp', alt: 'GymBros UI 2.0 progress screen', kind: 'phone' },
      { src: '/projects/gymbros/gymbros-profile.webp', alt: 'GymBros UI 2.0 profile screen', kind: 'phone' },
    ],
    caseStudy: {
      overview:
        'GymBros is an Android fitness companion built for people who want to log workouts quickly and see their progress clearly, without ads, clutter or friction between sets.',
      problem:
        'Many workout apps feel slow at the moment it matters most: in the middle of a session. Logging a set often takes too many taps, and the screen is crowded with features that get in the way of training.',
      idea:
        'Design a focused, premium training companion where logging is the fastest action on screen, progress is visible at a glance, and the extras like music, hydration and backup support the workout instead of competing with it.',
      built: [
        'A fast workout logger for strength and cardio sessions',
        'Progress views that surface history and trends per exercise',
        'Hydration tracking with quick-add actions',
        'Spotify integration to control music without leaving the app',
        'Cloud backup and sync powered by Firebase',
        'A theming system for a personalised, distraction-free look',
      ],
      featureDetails: [
        { title: 'Workout Tracking', description: 'Log sets, reps and weights in as few taps as possible.' },
        { title: 'Strength & Cardio', description: 'Support for both lifting sessions and cardio activities.' },
        { title: 'Progress Tracking', description: 'Review past sessions and see how each exercise evolves.' },
        { title: 'Hydration', description: 'Track daily water intake alongside training.' },
        { title: 'Spotify Integration', description: 'Control playback from inside the workout screen.' },
        { title: 'Cloud Backup', description: 'Keep workout data safe and restorable across devices.' },
      ],
      designProcess: [
        { step: 'Define', description: 'Identified the core loop: start workout, log set, rest, repeat, and made it the priority.' },
        { step: 'Design', description: 'Built a dark, high-contrast interface with large touch targets for use between sets.' },
        { step: 'Build', description: 'Implemented the UI in Jetpack Compose with Firebase for auth, data and backup.' },
        { step: 'Iterate', description: 'Refined flows based on real usage during training sessions.' },
      ],
      challenges: [
        { title: 'Speed of logging', description: 'Balancing flexible workout data with a logging flow that stays fast.' },
        { title: 'Third-party integration', description: 'Integrating Spotify playback controls reliably within the app experience.' },
        { title: 'Data sync', description: 'Designing a backup model that keeps local and cloud data consistent.' },
      ],
      learnings: [
        'Designing for a real context of use (mid-workout) changes every UI decision.',
        'Jetpack Compose makes iterating on polished, themeable UI much faster.',
        'Integrations add value only when they feel native to the core flow.',
      ],
    },
  },
  {
    slug: 'swift-tab',
    index: '03',
    name: 'Swift Tab',
    subtitle: 'Windows 11 Taskbar Companion',
    version: '0.4.0',
    description:
      'A Windows 11 app that docks a compact pill to the taskbar, bringing media controls, earbud battery, weather, clipboard history and a file shelf one glance away.',
    accent: 'oklch(0.78 0.13 225)',
    accent2: 'oklch(0.62 0.2 275)',
    platforms: ['Windows 11'],
    features: ['Media Controls', 'Earbuds Battery', 'Weather', 'Clipboard', 'Shelf', 'Control Center'],
    tech: [],
    githubUrl: 'https://github.com/SeNsXD/Swift-Tab',
    downloadUrl: 'https://github.com/SeNsXD/Swift-Tab/releases/latest',
    storeUrl: 'https://apps.microsoft.com/detail/9nnnhh83gfg1?hl=en-US&gl=IN',
    logo: '/projects/swift-tab/swift-tab-icon.png',
    visual: 'product-image',
    heroImage: {
      src: '/projects/swift-tab/swift-tab-hero.png',
      alt: 'Swift Tab on Windows 11: the Control Center, media card, weather card, file shelf and clipboard history, all docked to the taskbar',
      width: 2374,
      height: 1244,
    },
    cardImage: {
      src: '/projects/swift-tab/swift-tab-card.png',
      alt: 'Swift Tab media card and weather card above the Windows 11 taskbar',
      width: 1500,
      height: 1000,
    },
    screenshots: [],
    caseStudy: {
      overview:
        'Swift Tab turns the Windows 11 taskbar into a live activity surface. A compact pill docks beside the taskbar and shows what is happening right now, without opening another window.',
      problem:
        'Small everyday details, like the track that is playing, your earbuds\u2019 battery or a link you just copied, are scattered across apps and corners of the system. Checking any of them means leaving what you were doing.',
      idea:
        'Dock one adaptive pill to the taskbar that surfaces only the activities you turn on, and give people a Control Center to switch each module on or off.',
      built: [],
      featureDetails: [],
      designProcess: [],
      challenges: [],
      learnings: [],
    },
  },
  {
    slug: 'vzon-launcher',
    index: '04',
    name: 'Vzon Launcher',
    subtitle: 'A private, customizable Android launcher',
    description: 'A privacy-focused home screen with flexible folders, widgets, themes, wallpapers and built-in search.',
    accent: 'oklch(0.72 0.16 250)',
    accent2: 'oklch(0.67 0.17 225)',
    platforms: ['Android'],
    features: ['Private by design', 'Expandable Dock', 'Smart Folders', 'Widgets', 'Themes', 'Wallpapers', 'SmartType', 'News Feed'],
    tech: [],
    githubUrl: 'https://github.com/SeNsXD/Vzon-Launcher',
    logo: '/projects/vzon/vzon-mark.png',
    visual: 'product-image',
    heroImage: { src: '/projects/vzon/vzon-launcher-hero.png', alt: 'Vzon Launcher product hero with home screen, folders, news feed and privacy details', width: 1920, height: 1080 },
    cardImage: { src: '/projects/vzon/vzon-launcher-hero.png', alt: 'Vzon Launcher home screen and app showcase', width: 1920, height: 1080 },
    screenshots: [
      { src: '/projects/vzon/hero_folders.png', alt: 'Vzon Launcher folders and home screen', kind: 'framed' },
      { src: '/projects/vzon/expandable_dock.png', alt: 'Vzon Launcher expandable dock', kind: 'framed' },
      { src: '/projects/vzon/folder_editor.png', alt: 'Vzon Launcher folder editor', kind: 'framed' },
      { src: '/projects/vzon/widget_feed.png', alt: 'Vzon Launcher widgets and quick notes', kind: 'framed' },
      { src: '/projects/vzon/radial_menu.png', alt: 'Vzon Launcher radial app menu', kind: 'framed' },
      { src: '/projects/vzon/search.png', alt: 'Vzon Launcher smart search', kind: 'framed' },
      { src: '/projects/vzon/smarttype.png', alt: 'Vzon Launcher SmartType settings', kind: 'framed' },
      { src: '/projects/vzon/themes.png', alt: 'Vzon Launcher theme settings', kind: 'framed' },
      { src: '/projects/vzon/wallpapers.png', alt: 'Vzon Launcher wallpaper collections', kind: 'framed' },
      { src: '/projects/vzon/news_feed.png', alt: 'Vzon Launcher news feed', kind: 'framed' },
      { src: '/projects/vzon/ask_vzon.png', alt: 'Ask Vzon assistant inside the launcher', kind: 'framed' },
      { src: '/projects/vzon/vzon_privacy_landscape.png', alt: 'Vzon Launcher privacy and local data commitments', kind: 'card' },
    ],
    caseStudy: {
      overview: 'Vzon Launcher makes the Android home screen personal while keeping privacy at the center.',
      problem: 'Default home screens can be difficult to shape around the way someone uses their phone, and personalization should not require giving up control of personal data.',
      idea: 'Bring app organization, widgets and visual customization together in a launcher designed to keep user data on the device.',
      built: ['A customizable Android home screen', 'Folders, dock and app organization controls', 'Widgets, themes and wallpaper collections', 'Search and SmartType tools', 'Privacy controls and local backup'],
      featureDetails: [
        { title: 'Personal home screen', description: 'Arrange apps, folders and widgets to fit a preferred layout.' },
        { title: 'Expandable dock', description: 'Keep favorite apps within reach while making room for more shortcuts.' },
        { title: 'Search and SmartType', description: 'Find apps and use configurable text input tools from the launcher.' },
        { title: 'Themes and wallpapers', description: 'Adjust the look of the home screen with theme and wallpaper options.' },
        { title: 'Privacy first', description: 'The supplied product overview highlights local data, no ads and no account requirement.' },
      ],
      designProcess: [],
      challenges: [],
      learnings: [],
    },
  },
  {
    slug: 'where-my-money-went',
    index: '05',
    name: 'Where My Money Went',
    subtitle: 'Location-aware spending and trip budgets',
    description: 'An in-development spending tracker that uses location to help people remember where they spent, with trip planning and budget tracking.',
    accent: 'oklch(0.75 0.16 160)',
    accent2: 'oklch(0.74 0.14 95)',
    platforms: ['In development'],
    features: ['Location-based spending history', 'Trip budgets', 'Spending summaries'],
    tech: [],
    status: 'Under Development',
    logo: '/projects/where-my-money-went/app-icon.png',
    visual: 'product-image',
    heroImage: { src: '/projects/where-my-money-went/concept.svg', alt: 'Early visual concept for Where My Money Went spending and trip budgets', width: 1600, height: 1000 },
    cardImage: { src: '/projects/where-my-money-went/concept.svg', alt: 'Early visual concept for Where My Money Went spending and trip budgets', width: 1600, height: 1000 },
    screenshots: [],
    caseStudy: {
      overview: 'Where My Money Went is an in-development spending tracker focused on the place behind each purchase.',
      problem: 'A transaction list can show amounts and dates but still leave people wondering where a purchase happened, especially while traveling.',
      idea: 'Connect spending history with location and give trips their own budgets so expenses make more sense in context.',
      built: [],
      featureDetails: [
        { title: 'Location-aware history', description: 'See where spending happened alongside the transaction.' },
        { title: 'Trip budgets', description: 'Plan a budget for a trip and track spending against it.' },
        { title: 'Spending overview', description: 'Review purchases and spending patterns in one place.' },
      ],
      designProcess: [],
      challenges: [],
      learnings: [],
    },
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
