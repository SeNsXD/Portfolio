import Image from 'next/image'
import type { Project } from '@/lib/projects'
import { Reveal } from '../reveal'
import { CaseSection } from './case-section'

const stories = [
  { title: 'Home', intro: 'A clear overview of recent activity.', details: [
    { title: 'Spending at a glance', text: 'The refreshed home screen brings a spending summary and recent receipts into view.' },
    { title: 'Quick access', text: 'Keep common destinations close from the main screen.' },
  ] },
  { title: 'Library', intro: 'Collections for everyday details.', details: [
    { title: 'Organized memories', text: 'Group saved details into named collections and find them again from one screen.' },
    { title: 'A home for what matters', text: 'Keep the things you want to remember together in a dedicated library.' },
  ] },
  { title: 'Reminders', intro: 'Keep a date from slipping by.', details: [
    { title: 'Scheduled alerts', text: 'Save reminders for the tasks and events you want to revisit.' },
    { title: 'A focused list', text: 'See upcoming reminders without searching through unrelated notes.' },
  ] },
  { title: 'Google Drive Backup', intro: 'Keep a recoverable copy.', details: [
    { title: 'Backup controls', text: 'Choose a backup action and review its status from a dedicated screen.' },
    { title: 'More confidence', text: 'Make it easier to keep important saved information backed up.' },
  ] },
  { title: 'Sticky Notes', intro: 'Capture a thought in the moment.', details: [
    { title: 'Quick notes', text: 'Jot down a detail before it gets lost in the day.' },
    { title: 'Easy to return to', text: 'Keep notes in a familiar place alongside other saved memories.' },
  ] },
  { title: 'Captures', intro: 'A place for the things you save.', details: [
    { title: 'Saved images', text: 'Keep visual references together so they are easier to browse later.' },
    { title: 'Browse at a glance', text: 'Scan saved captures from a dedicated visual collection.' },
  ] },
  { title: 'Documents', intro: 'Keep important files close.', details: [
    { title: 'Document collection', text: 'Gather useful documents in one place for later reference.' },
  ] },
  { title: 'Commitments', intro: 'Remember the payments ahead.', details: [
    { title: 'Upcoming amounts', text: 'Review upcoming commitments and their amounts in one list.' },
  ] },
  { title: 'Legacy Backup', intro: 'Bring an existing backup forward.', details: [
    { title: 'Restore support', text: 'Keep a dedicated path for working with older Recall backups.' },
  ] },
]

export function RecallStory({ project }: { project: Project }) {
  return <>
    {stories.map((story, i) => {
      const isCard = project.screenshots[i]?.kind === 'card' || story.title === 'Privacy & Security'
      return (
        <CaseSection key={story.title} eyebrow={story.title} title={story.intro} accent={project.accent}>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Reveal className={i % 2 ? 'lg:order-2' : undefined}>
              <div className="space-y-8">
                {story.details.map(detail => <div key={detail.title}>
                  <h3 className="text-xl font-semibold text-foreground">{detail.title}</h3>
                  <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{detail.text}</p>
                </div>)}
              </div>
            </Reveal>
            <Reveal className={isCard ? 'overflow-hidden rounded-[2rem] border border-border bg-card/50 p-3 sm:p-6' : 'rounded-[2rem] border border-border bg-card/50 p-4 sm:p-8'}>
              <Image
                src={project.screenshots[i].src}
                alt={project.screenshots[i].alt}
                width={isCard ? 1080 : 1148}
                height={isCard ? 1920 : 2468}
                sizes={isCard ? '(min-width: 640px) 460px, 90vw' : '(min-width: 640px) 400px, 90vw'}
                className={isCard ? 'mx-auto h-auto w-full max-w-[440px] rounded-2xl object-contain shadow-2xl' : 'mx-auto h-auto w-full max-w-[400px] object-contain'}
              />
            </Reveal>
          </div>
        </CaseSection>
      )
    })}
  </>
}

export function RecallFinal({ project }: { project: Project }) {
  return <CaseSection eyebrow="Final product" title="You do not need to remember everything." accent={project.accent}>
    <Reveal>
      <p className="text-2xl font-medium" style={{ color: project.accent }}>Recall does.</p>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">A conversation to save a detail. A Library to give it a home. A timeline to revisit it. Recall brings these moments together as your second memory.</p>
    </Reveal>
  </CaseSection>
}
