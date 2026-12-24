import { ProfileAvatar } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <ProfileAvatar name="Extra Small" size="xs" color="sky" />
      <ProfileAvatar name="Small Size" size="sm" color="sky" />
      <ProfileAvatar name="Medium Size" size="md" color="sky" shape="rounded" />
      <ProfileAvatar name="Large Size" size="lg" color="sky" shape="squircle" />
      <ProfileAvatar name="Xtra Large" size="xl" color="sky" shape="square" />
      <ProfileAvatar name="Any Number" size={96} color="sky" />
    </div>
  )
}
