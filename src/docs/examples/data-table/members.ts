export interface Member {
  id: number
  name: string
  email: string
  role: 'Org admin' | 'Compliance officer' | 'Manager' | 'Viewer'
  department: string
  status: 'Active' | 'Invited' | 'Suspended'
  lastSeen: string
  permissions: number
}

const names = [
  'Elena Rostova', 'David Zhao', 'Priya Patel', 'Marcus Lee', 'Amara Okafor', 'Yuki Tanaka', 'Noah Kim', 'Carlos Diaz',
  'Fatima Hassan', 'Ivan Petrov', 'Grace Chen', 'Kenji Sato', 'Zara Ahmed', 'Tom Novak', 'Nadia Ivanova', 'Owen Brooks',
  'Leila Haddad', 'Victor Volkov', 'Ines Moreau', 'Samuel Wright', 'Rosa Almeida', 'Henrik Berg', 'Mei Lin', 'Jonas Weber',
]
const roles = ['Org admin', 'Viewer', 'Manager', 'Viewer', 'Compliance officer'] as const
const departments = ['Platform', 'Finance', 'Support', 'Legal']
const permissions = { 'Org admin': 42, 'Compliance officer': 17, Manager: 23, Viewer: 6 }

export const members: Member[] = names.map((name, i) => {
  const role = roles[i % roles.length]
  return {
    id: i + 1,
    name,
    email: `${name.toLowerCase().replace(' ', '.')}@acme.com`,
    role,
    department: departments[(i * 3) % departments.length],
    status: i % 7 === 3 ? 'Invited' : i % 9 === 8 ? 'Suspended' : 'Active',
    lastSeen: `2026-09-${String(28 - i).padStart(2, '0')}`,
    permissions: permissions[role],
  }
})
