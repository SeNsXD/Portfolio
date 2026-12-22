import Image from 'next/image'
import type { Project } from '@/lib/projects'
import { Reveal } from '../reveal'
import { CaseSection } from './case-section'

type StoryImage = { name: string; alt: string; width: number; height: number }
type Story = {
  eyebrow: string
  title: string
  details: { title: string; text: string }[]
  images: StoryImage[]
}

const stories: Story[] = [
  {
    eyebrow: 'Home',
    title: 'A quick view of your day.',
    details: [
      { title: 'A compact dashboard', text: 'See the weather, media listening and screen time from one taskbar companion. Open a card to explore the details.' },
    ],
    images: [
      { name: 'home', alt: 'Swift Tab dashboard with weather, media tracker and screen time cards', width: 525, height: 675 },
    ],
  },
  {
    eyebrow: 'Media',
    title: 'Playback and listening history.',
    details: [
      { title: 'Control the current track', text: 'Use the media card to pause, skip or seek. The taskbar pill keeps the current track within reach.' },
      { title: 'Media tracker', text: 'Review listening time, your most-played artists and tracks, and listening breakdowns.' },
    ],
    images: [
      { name: 'media', alt: 'Swift Tab media player with playback controls and volume', width: 618, height: 552 },
      { name: 'media-tracker', alt: 'Swift Tab media tracker showing listening time and top tracks', width: 528, height: 848 },
    ],
  },
  {
    eyebrow: 'Weather & Bluetooth',
    title: 'Weather and device status at a glance.',
    details: [
      { title: 'Forecasts', text: 'Check current conditions and switch between hourly and daily forecasts.' },
      { title: 'Bluetooth battery', text: 'See battery levels for connected devices and manage their connections.' },
    ],
    images: [
      { name: 'weather', alt: 'Swift Tab weather forecast with daily temperatures', width: 503, height: 627 },
      { name: 'bluetooth', alt: 'Swift Tab Bluetooth battery panel with connected devices', width: 510, height: 522 },
    ],
  },
  {
    eyebrow: 'Shelf',
    title: 'Keep files close by.',
    details: [
      { title: 'A place for files', text: 'Park files on the shelf for quick access and use the available actions when you need them.' },
    ],
    images: [
      { name: 'shelf', alt: 'Swift Tab shelf with sample file previews', width: 552, height: 618 },
    ],
  },
  {
    eyebrow: 'Clipboard & Notes',
    title: 'Save what you copy and jot down ideas.',
    details: [
      { title: 'Clipboard history', text: 'Browse copied items by type and return to a recent text snippet, link or image.' },
      { title: 'Quick notes', text: 'Write and format notes directly in the panel, then copy or share them.' },
    ],
    images: [
      { name: 'clipboard', alt: 'Swift Tab clipboard history with sample text entries', width: 582, height: 603 },
      { name: 'notes', alt: 'Swift Tab note editor with formatting and sharing actions', width: 598, height: 492 },
    ],
  },
  {
    eyebrow: 'Audio',
    title: 'Manage sound input and output.',
    details: [
      { title: 'Choose a device', text: 'Switch between available speakers, headphones and microphones.' },
      { title: 'Adjust levels', text: 'Change output volume or microphone level from the corresponding panel.' },
    ],
    images: [
      { name: 'audio-output', alt: 'Swift Tab audio output device and volume controls', width: 542, height: 532 },
      { name: 'audio-input', alt: 'Swift Tab audio input devices and microphone level', width: 500, height: 568 },
    ],
  },
  {
    eyebrow: 'Digital wellbeing',
    title: 'Understand your screen time.',
    details: [
      { title: 'Daily activity', text: 'See time spent on the PC and a breakdown of the apps used most.' },
    ],
    images: [
      { name: 'digital-wellbeing', alt: 'Swift Tab digital wellbeing panel with screen time and app usage', width: 522, height: 678 },
    ],
  },
]

export function SwiftTabStory({ project }: { project: Project }) {
  return (
    <>
      {stories.map((story, i) => (
        <CaseSection key={story.eyebrow} eyebrow={story.eyebrow} title={story.title} accent={project.accent}>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className={i % 2 ? 'lg:order-2' : undefined}>
              <div className="space-y-8">
                {story.details.map((detail) => (
                  <div key={detail.title}>
                    <h3 className="text-xl font-semibold text-foreground">{detail.title}</h3>
                    <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{detail.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal className="rounded-[2rem] border border-border bg-card/50 p-4 sm:p-8">
              <div className={story.images.length > 1 ? 'grid grid-cols-2 items-center gap-3 sm:gap-5' : ''}>
                {story.images.map((image) => (
                  <Image
                    key={image.name}
                    src={'/projects/swift-tab/swift-tab-' + image.name + '.webp'}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes={story.images.length > 1 ? '(min-width: 1024px) 260px, 42vw' : '(min-width: 1024px) 520px, 90vw'}
                    className="mx-auto h-auto w-full rounded-xl object-contain drop-shadow-[0_16px_35px_rgba(0,0,0,0.35)]"
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </CaseSection>
      ))}
    </>
  )
}

export function SwiftTabFinal({ project }: { project: Project }) {
  return (
    <CaseSection eyebrow="Final product" title="Everything you need, one glance away." accent={project.accent}>
      <Reveal>
        <p className="text-2xl font-medium" style={{ color: project.accent }}>Swift Tab keeps it in the taskbar.</p>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          Media, weather, files, notes, audio controls and activity insights stay close at hand.
        </p>
      </Reveal>
    </CaseSection>
  )
}
