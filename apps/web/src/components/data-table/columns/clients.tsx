/**
 * Example column definitions for Clients table
 * 
 * This file demonstrates how to define columns for the DataTable component
 * using TanStack Table. You can use this as a reference for creating
 * column definitions for other tables.
 */

import { type ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { Button, Badge, Avatar } from '@/components/ui'
import { MoreVertical } from 'lucide-react'

// Client row type (matches the transformed data structure)
export interface ClientTableRow {
  id: string
  name: string
  phone: string
  membership: string
  status: 'active' | 'inactive' | 'expired' | 'due'
  expiresIn: string
  classes: number
  joinedDate: string
  dueAmount?: number
}

export const clientColumns: ColumnDef<ClientTableRow>[] = [
  {
    accessorKey: 'name',
    header: 'Client',
    cell: ({ row }) => {
      const client = row.original
      return (
        <div className="flex items-center gap-3">
          <Avatar name={client.name} size="sm" />
          <div>
            <p className="text-body font-medium text-text-primary">{client.name}</p>
            <p className="text-body-sm text-text-secondary">{client.phone}</p>
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: 'membership',
    header: 'Membership',
    cell: ({ getValue }) => (
      <p className="text-body text-text-primary">{getValue() as string}</p>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ getValue }) => {
      const status = getValue() as string
      const variantMap: Record<string, 'success' | 'error' | 'warning' | 'neutral'> = {
        active: 'success',
        due: 'error',
        expired: 'warning',
        inactive: 'neutral',
      }
      return <Badge variant={variantMap[status] || 'neutral'}>{status}</Badge>
    },
  },
  {
    accessorKey: 'expiresIn',
    header: 'Expires',
    cell: ({ row }) => {
      const client = row.original
      return (
        <div>
          <p
            className={`text-body ${
              client.status === 'due' ? 'text-status-error' : 'text-text-secondary'
            }`}
          >
            {client.expiresIn}
          </p>
          {client.dueAmount && (
            <p className="text-body-sm text-terracotta font-medium">
              ₹{client.dueAmount.toLocaleString()} due
            </p>
          )}
        </div>
      )
    },
  },
  {
    accessorKey: 'classes',
    header: 'Classes',
    cell: ({ getValue }) => (
      <p className="text-body text-text-primary">{getValue() as number}</p>
    ),
  },
  {
    id: 'actions',
    header: () => <div className="text-right">Actions</div>,
    cell: ({ row }) => {
      const client = row.original
      return (
        <div className="flex items-center justify-end gap-2">
          <Link href={`/clients/${client.id}`}>
            <Button variant="ghost" size="sm">
              View
            </Button>
          </Link>
          <button className="p-2 hover:bg-sage-tint rounded-button transition-colors">
            <MoreVertical className="h-4 w-4 text-text-secondary" />
          </button>
        </div>
      )
    },
  },
]

