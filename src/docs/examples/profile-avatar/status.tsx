import { ProfileAvatar } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex items-center gap-5">
      <ProfileAvatar name="Elena Rostova" size="lg" color="blue" showStatus status="online" />
      <ProfileAvatar name="David Zhao" size="lg" color="amber" showStatus status="away" />
      <ProfileAvatar name="Priya Patel" size="lg" color="rose" showStatus status="busy" />
      <ProfileAvatar name="Marcus Lee" size="lg" showStatus status="offline" />
    </div>
  )
}
