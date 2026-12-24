import { useState } from 'react'
import { Building2, KeyRound, LayoutDashboard, Pencil, Plus, ScrollText, Trash2, Users } from 'lucide-react'
import {
  Button,
  DataTable,
  DeleteModal,
  IconButton,
  Modal,
  ProfileAvatar,
  Select,
  TextInput,
  type ColumnDef,
} from '@thepadhiar/ui-components'
import { members, type Member } from '../examples/data-table/members'

const MENU = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Members', icon: Users },
  { name: 'Roles', icon: KeyRound },
  { name: 'Teams', icon: Building2 },
  { name: 'Audit log', icon: ScrollText },
]
const tone = {
  Active: 'bg-ui-success-soft text-ui-success-ink',
  Invited: 'bg-ui-warning-soft text-ui-warning-ink',
  Suspended: 'bg-ui-danger-soft text-ui-danger-ink',
}
const roles = (['Org admin', 'Compliance officer', 'Manager', 'Viewer'] as const).map((r) => ({ value: r, label: r }))

const columns: ColumnDef<Member>[] = [
  {
    key: 'name',
    header: 'Member',
    sortable: true,
    render: (m) => (
      <div className="flex items-center gap-3">
        <ProfileAvatar name={m.name} src={m.id === 1 ? '/elena.svg' : undefined} size="sm" color="auto" />
        <div className="min-w-0">
          <div className="font-medium whitespace-nowrap">{m.name}</div>
          <div className="text-[13px] text-ui-ink-3">{m.email}</div>
        </div>
      </div>
    ),
  },
  { key: 'role', header: 'Role', sortable: true, filterable: true, filterType: 'select', filterOptions: roles },
  { key: 'department', header: 'Team', sortable: true },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    render: (m) => <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tone[m.status]}`}>{m.status}</span>,
  },
]

/** The product shot: a working screen made only from the library. Inviting and removing really work. */
export function MembersScreen() {
  const [rows, setRows] = useState(members)
  const [inviting, setInviting] = useState(false)
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Viewer')
  const [removing, setRemoving] = useState<Member | null>(null)

  const invite = (e: React.FormEvent) => {
    e.preventDefault()
    const name = email
      .split('@')[0]
      .split(/[._-]/)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ')
    setRows([
      { id: Math.max(...rows.map((m) => m.id)) + 1, name, email, role: role as Member['role'], department: 'Platform', status: 'Invited', lastSeen: '', permissions: 0 },
      ...rows,
    ])
    setInviting(false)
  }

  return (
    <div data-ui className="overflow-hidden rounded-t-2xl border border-b-0 border-ui-line-strong bg-ui-surface text-left shadow-ui-pop">
      <div className="grid md:grid-cols-[13rem_minmax(0,1fr)]">
        <div className="hidden border-r border-ui-line bg-ui-canvas p-3 md:block">
          <div className="flex items-center gap-2.5 px-2 py-2 text-sm font-semibold">
            <ProfileAvatar name="Acme" shape="rounded" size="xs" color="blue" />
            Acme
          </div>
          <ul className="mt-3 flex flex-col gap-0.5 text-sm">
            {MENU.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className={`flex items-center gap-2.5 rounded-ui px-2.5 py-2 ${name === 'Members' ? 'bg-ui-accent-soft font-medium text-ui-accent-ink' : 'text-ui-ink-2'}`}
              >
                <Icon aria-hidden="true" className="size-4" />
                {name}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 p-4 sm:p-6">
          <DataTable
            variant="minimal"
            title="Members"
            description="Invite people and choose what they can do."
            data={rows}
            columns={columns}
            getRowId={(m) => m.id}
            searchPlaceholder="Search members"
            defaultPageSize={5}
            toolbar={
              <Button
                variant="primary"
                leftIcon={<Plus />}
                onClick={() => {
                  setEmail('')
                  setInviting(true)
                }}
              >
                Invite member
              </Button>
            }
            rowActions={(m) => (
              <>
                <IconButton variant="ghost" size="sm" icon={<Pencil />} ariaLabel={`Edit ${m.name}`} />
                <IconButton variant="ghost" size="sm" icon={<Trash2 />} ariaLabel={`Remove ${m.name}`} onClick={() => setRemoving(m)} />
              </>
            )}
          />
        </div>
      </div>

      <Modal
        isOpen={inviting}
        onClose={() => setInviting(false)}
        title="Invite a member"
        description="They get an email with a link to join."
        footer={
          <>
            <Button variant="outline" onClick={() => setInviting(false)}>Cancel</Button>
            <Button type="submit" form="invite" variant="primary">
              Send invite
            </Button>
          </>
        }
      >
        <form id="invite" onSubmit={invite} className="flex flex-col gap-4">
          <TextInput label="Work email" type="email" required placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Select label="Role" options={roles} value={role} onChange={setRole} />
        </form>
      </Modal>
      <DeleteModal
        isOpen={removing !== null}
        onClose={() => setRemoving(null)}
        title="Remove this member?"
        itemName={removing?.name}
        message="They lose access right away."
        confirmText="Remove"
        onConfirm={() => {
          setRows(rows.filter((m) => m !== removing))
          setRemoving(null)
        }}
      />
    </div>
  )
}
