import { ProfileAvatar } from '@thepadhiar/ui-components'

const team = ['Elena Rostova', 'David Zhao', 'Priya Patel', 'Marcus Lee', 'Amara Okafor']

export default function Example() {
  return (
    <div className="flex items-center">
      <div className="flex -space-x-2.5">
        {team.map((name) => (
          <ProfileAvatar key={name} name={name} title={name} color="auto" ring />
        ))}
      </div>
      <span className="ml-3 text-sm text-ui-ink-2">and 12 others</span>
    </div>
  )
}
