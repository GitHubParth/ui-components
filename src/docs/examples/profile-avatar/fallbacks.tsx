import { ProfileAvatar } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex items-center gap-5">
      <ProfileAvatar src="/elena.svg" name="Elena Rostova" size="lg" />
      <ProfileAvatar src="/missing.jpg" name="David Zhao" size="lg" color="auto" />
      <ProfileAvatar name="Priya Patel" size="lg" />
      <ProfileAvatar size="lg" />
    </div>
  )
}
