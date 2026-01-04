'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Phone,
  Mail,
  Calendar,
  Clock,
  MessageSquare,
  UserPlus,
  Edit2,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar, Input } from '@/components/ui'

// Mock lead data
const leadsData: Record<string, {
  id: string
  name: string
  phone: string
  email: string
  status: 'new' | 'contacted' | 'trial' | 'converted' | 'lost'
  source: string
  interest: string
  createdAt: string
  lastContact: string | null
  notes: { id: number; date: string; text: string; author: string }[]
  trialClass?: { date: string; className: string; attended: boolean }
}> = {
  '1': {
    id: '1',
    name: 'Sanjay Kapoor',
    phone: '9876512345',
    email: 'sanjay.k@email.com',
    status: 'trial',
    source: 'Website',
    interest: 'Morning yoga classes',
    createdAt: '2025-12-28',
    lastContact: '2026-01-01',
    notes: [
      { id: 1, date: '2025-12-28', text: 'Initial inquiry about morning classes', author: 'Priya Sharma' },
      { id: 2, date: '2025-12-30', text: 'Called back, interested in trial class', author: 'Priya Sharma' },
      { id: 3, date: '2026-01-01', text: 'Scheduled trial for Jan 3rd', author: 'Priya Sharma' },
    ],
    trialClass: { date: '2026-01-03', className: 'Morning Flow', attended: false },
  },
  '2': {
    id: '2',
    name: 'Divya Menon',
    phone: '9876523456',
    email: 'divya.m@email.com',
    status: 'new',
    source: 'Referral',
    interest: 'Prenatal yoga',
    createdAt: '2026-01-01',
    lastContact: null,
    notes: [
      { id: 1, date: '2026-01-01', text: 'Referred by existing client Meera Singh', author: 'System' },
    ],
  },
  '3': {
    id: '3',
    name: 'Rohit Verma',
    phone: '9876534567',
    email: 'rohit.v@email.com',
    status: 'contacted',
    source: 'Walk-in',
    interest: 'Power yoga, weight loss',
    createdAt: '2025-12-25',
    lastContact: '2025-12-27',
    notes: [
      { id: 1, date: '2025-12-25', text: 'Walked in asking about intensive programs', author: 'Priya Sharma' },
      { id: 2, date: '2025-12-27', text: 'Sent schedule and pricing via WhatsApp', author: 'Priya Sharma' },
    ],
  },
}

// Lost reasons for tracking
const lostReasons = [
  'Price too high',
  'Location inconvenient',
  'Schedule conflict',
  'Not interested anymore',
  'Joined competitor',
  'No response / Unreachable',
  'Personal reasons',
  'Other',
]

export default function LeadDetailPage() {
  const params = useParams()
  const router = useRouter()
  const leadId = params.id as string
  const lead = leadsData[leadId]

  const [newNote, setNewNote] = useState('')
  const [status, setStatus] = useState(lead?.status || 'new')
  const [showLostModal, setShowLostModal] = useState(false)
  const [showConvertModal, setShowConvertModal] = useState(false)
  const [lostReason, setLostReason] = useState('')
  const [lostNotes, setLostNotes] = useState('')

  if (!lead) {
    return (
      <div className="space-y-6">
        <Link
          href="/leads"
          className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Leads
        </Link>
        <Card className="text-center py-12">
          <AlertCircle className="h-12 w-12 text-status-warning mx-auto mb-4" />
          <h2 className="text-h2 text-text-primary mb-2">Lead Not Found</h2>
          <p className="text-body text-text-secondary mb-4">
            The lead you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/leads">
            <Button variant="primary">View All Leads</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const getStatusBadge = (s: string) => {
    switch (s) {
      case 'new':
        return <Badge variant="info">New</Badge>
      case 'contacted':
        return <Badge variant="warning">Contacted</Badge>
      case 'trial':
        return <Badge variant="neutral">Trial Scheduled</Badge>
      case 'converted':
        return <Badge variant="success">Converted</Badge>
      case 'lost':
        return <Badge variant="error">Lost</Badge>
      default:
        return <Badge variant="neutral">{s}</Badge>
    }
  }

  const handleAddNote = () => {
    if (!newNote.trim()) return
    // In real app, this would save to API
    alert(`Note added: ${newNote}`)
    setNewNote('')
  }

  const handleStatusChange = (newStatus: typeof status) => {
    if (newStatus === 'lost') {
      setShowLostModal(true)
      return
    }
    if (newStatus === 'converted') {
      setShowConvertModal(true)
      return
    }
    setStatus(newStatus)
    // In real app, this would save to API
  }

  const handleMarkLost = () => {
    if (!lostReason) {
      alert('Please select a reason for losing this lead')
      return
    }
    setStatus('lost')
    setShowLostModal(false)
    // In real app, this would save to API with the reason
    console.log('Lead marked as lost:', { reason: lostReason, notes: lostNotes })
    alert(`Lead marked as lost. Reason: ${lostReason}`)
  }

  const handleConvert = () => {
    setShowConvertModal(true)
  }

  const handleConfirmConvert = () => {
    // In real app, this would:
    // 1. Create a new client record from lead data
    // 2. Update lead status to 'converted'
    // 3. Redirect to the new client page
    setStatus('converted')
    setShowConvertModal(false)
    router.push(`/clients/new?leadId=${lead.id}&name=${encodeURIComponent(lead.name)}&phone=${lead.phone}&email=${encodeURIComponent(lead.email)}&converted=true`)
  }

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link
        href="/leads"
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Leads
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <Avatar name={lead.name} size="lg" />
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-h1 text-text-primary">{lead.name}</h1>
              {getStatusBadge(status)}
            </div>
            <p className="text-body text-text-secondary mt-1">
              Lead since {new Date(lead.createdAt).toLocaleDateString('en-IN', { 
                day: 'numeric', 
                month: 'short', 
                year: 'numeric' 
              })} · Source: {lead.source}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {status !== 'converted' && status !== 'lost' && (
            <Button variant="primary" icon={UserPlus} onClick={handleConvert}>
              Convert to Client
            </Button>
          )}
          <Button variant="secondary" icon={Edit2}>
            Edit
          </Button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact Info */}
          <Card>
            <CardHeader title="Contact Information" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="flex items-center gap-3 p-3 bg-sage-tint rounded-lg">
                <div className="p-2 bg-white rounded-lg">
                  <Phone className="h-5 w-5 text-sage-deep" />
                </div>
                <div>
                  <p className="text-body-sm text-text-secondary">Phone</p>
                  <p className="text-body font-medium text-text-primary">{lead.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-sage-tint rounded-lg">
                <div className="p-2 bg-white rounded-lg">
                  <Mail className="h-5 w-5 text-sage-deep" />
                </div>
                <div>
                  <p className="text-body-sm text-text-secondary">Email</p>
                  <p className="text-body font-medium text-text-primary">{lead.email}</p>
                </div>
              </div>
            </div>
            <div className="mt-4 p-3 bg-sand rounded-lg">
              <p className="text-body-sm text-text-secondary mb-1">Interest</p>
              <p className="text-body text-text-primary">{lead.interest}</p>
            </div>
          </Card>

          {/* Trial Class (if scheduled) */}
          {lead.trialClass && (
            <Card className={lead.trialClass.attended ? 'border-status-success/30 bg-status-success/5' : 'border-status-info/30 bg-status-info/5'}>
              <CardHeader 
                title="Trial Class" 
                subtitle={lead.trialClass.attended ? 'Completed' : 'Scheduled'}
              />
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg ${lead.trialClass.attended ? 'bg-status-success/10' : 'bg-status-info/10'}`}>
                    <Calendar className={`h-6 w-6 ${lead.trialClass.attended ? 'text-status-success' : 'text-status-info'}`} />
                  </div>
                  <div>
                    <p className="text-body font-medium text-text-primary">{lead.trialClass.className}</p>
                    <p className="text-body-sm text-text-secondary">
                      {new Date(lead.trialClass.date).toLocaleDateString('en-IN', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
                {!lead.trialClass.attended && (
                  <Button variant="secondary" size="sm">
                    Mark Attended
                  </Button>
                )}
              </div>
            </Card>
          )}

          {/* Notes & Activity */}
          <Card>
            <CardHeader title="Notes & Activity" subtitle={`${lead.notes.length} entries`} />
            
            {/* Add Note */}
            <div className="mt-4 flex gap-2">
              <Input
                placeholder="Add a note..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                className="flex-1"
              />
              <Button variant="primary" onClick={handleAddNote} disabled={!newNote.trim()}>
                Add Note
              </Button>
            </div>

            {/* Notes List */}
            <div className="mt-4 space-y-3">
              {lead.notes.map((note) => (
                <div key={note.id} className="p-3 bg-sage-tint/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-body-sm font-medium text-text-primary">{note.author}</span>
                    <span className="text-body-sm text-text-secondary">
                      {new Date(note.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <p className="text-body text-text-secondary">{note.text}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column - Status & Actions */}
        <div className="space-y-6">
          {/* Status Card */}
          <Card>
            <CardHeader title="Lead Status" />
            <div className="mt-4 space-y-2">
              {['new', 'contacted', 'trial', 'converted', 'lost'].map((s) => (
                <button
                  key={s}
                  onClick={() => handleStatusChange(s as typeof status)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                    status === s
                      ? 'border-sage bg-sage-tint'
                      : 'border-border hover:border-sage-soft hover:bg-sage-tint/30'
                  }`}
                >
                  <span className={`text-body capitalize ${status === s ? 'font-medium text-sage-deep' : 'text-text-secondary'}`}>
                    {s === 'trial' ? 'Trial Scheduled' : s}
                  </span>
                  {status === s && <CheckCircle className="h-5 w-5 text-sage-deep" />}
                </button>
              ))}
            </div>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader title="Quick Actions" />
            <div className="mt-4 space-y-2">
              <a href={`tel:${lead.phone}`} className="block">
                <Button variant="secondary" className="w-full justify-start" icon={Phone}>
                  Call {lead.name.split(' ')[0]}
                </Button>
              </a>
              <a href={`mailto:${lead.email}`} className="block">
                <Button variant="secondary" className="w-full justify-start" icon={Mail}>
                  Send Email
                </Button>
              </a>
              <a href={`https://wa.me/91${lead.phone}`} target="_blank" rel="noopener noreferrer" className="block">
                <Button variant="secondary" className="w-full justify-start" icon={MessageSquare}>
                  WhatsApp
                </Button>
              </a>
              {status !== 'trial' && status !== 'converted' && (
                <Link href={`/classes?schedule_trial=${lead.id}`}>
                  <Button variant="secondary" className="w-full justify-start" icon={Calendar}>
                    Schedule Trial
                  </Button>
                </Link>
              )}
            </div>
          </Card>

          {/* Timeline */}
          <Card className="bg-sage-tint/30 border-0">
            <CardHeader title="Timeline" />
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-sage-deep" />
                <div>
                  <p className="text-body-sm text-text-primary">Created</p>
                  <p className="text-body-sm text-text-secondary">
                    {new Date(lead.createdAt).toLocaleDateString('en-IN')}
                  </p>
                </div>
              </div>
              {lead.lastContact && (
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-status-info" />
                  <div>
                    <p className="text-body-sm text-text-primary">Last Contact</p>
                    <p className="text-body-sm text-text-secondary">
                      {new Date(lead.lastContact).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                </div>
              )}
              {lead.trialClass && (
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${lead.trialClass.attended ? 'bg-status-success' : 'bg-status-warning'}`} />
                  <div>
                    <p className="text-body-sm text-text-primary">Trial Class</p>
                    <p className="text-body-sm text-text-secondary">
                      {new Date(lead.trialClass.date).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Danger Zone */}
          <Card className="border-status-error/20">
            <Button variant="ghost" className="w-full text-status-error hover:bg-status-error/10" icon={Trash2}>
              Delete Lead
            </Button>
          </Card>
        </div>
      </div>

      {/* Lost Lead Modal */}
      {showLostModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader 
              title="Mark Lead as Lost" 
              action={
                <button
                  onClick={() => setShowLostModal(false)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              }
            />
            <div className="mt-4 space-y-4">
              <div className="p-3 bg-status-error/10 rounded-lg flex items-start gap-3">
                <XCircle className="h-5 w-5 text-status-error flex-shrink-0 mt-0.5" />
                <p className="text-body-sm text-text-secondary">
                  This will mark the lead as lost. Please provide a reason to help improve conversion rates.
                </p>
              </div>

              <div>
                <label className="block text-label text-text-secondary mb-2">
                  Reason <span className="text-status-error">*</span>
                </label>
                <select
                  value={lostReason}
                  onChange={(e) => setLostReason(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage"
                >
                  <option value="">Select a reason...</option>
                  {lostReasons.map((reason) => (
                    <option key={reason} value={reason}>{reason}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-label text-text-secondary mb-2">
                  Additional Notes
                </label>
                <textarea
                  value={lostNotes}
                  onChange={(e) => setLostNotes(e.target.value)}
                  placeholder="Any additional details..."
                  rows={3}
                  className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage resize-none"
                />
              </div>

              <div className="flex gap-3">
                <Button variant="secondary" className="flex-1" onClick={() => setShowLostModal(false)}>
                  Cancel
                </Button>
                <Button 
                  variant="primary" 
                  className="flex-1 bg-status-error hover:bg-status-error/90"
                  onClick={handleMarkLost}
                  disabled={!lostReason}
                >
                  Mark as Lost
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Convert Lead Modal */}
      {showConvertModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader 
              title="Convert Lead to Client" 
              action={
                <button
                  onClick={() => setShowConvertModal(false)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              }
            />
            <div className="mt-4 space-y-4">
              <div className="p-3 bg-status-success/10 rounded-lg flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-status-success flex-shrink-0 mt-0.5" />
                <p className="text-body-sm text-text-secondary">
                  Great news! This will create a new client record and mark this lead as converted.
                </p>
              </div>

              <div className="p-4 bg-sand rounded-lg">
                <p className="text-body-sm text-text-secondary mb-2">New client will be created with:</p>
                <div className="space-y-1">
                  <p className="text-body text-text-primary">
                    <span className="font-medium">Name:</span> {lead.name}
                  </p>
                  <p className="text-body text-text-primary">
                    <span className="font-medium">Phone:</span> {lead.phone}
                  </p>
                  <p className="text-body text-text-primary">
                    <span className="font-medium">Email:</span> {lead.email}
                  </p>
                </div>
              </div>

              <p className="text-body-sm text-text-secondary">
                You'll be redirected to complete the client profile and assign a membership plan.
              </p>

              <div className="flex gap-3">
                <Button variant="secondary" className="flex-1" onClick={() => setShowConvertModal(false)}>
                  Cancel
                </Button>
                <Button 
                  variant="primary" 
                  className="flex-1"
                  icon={UserPlus}
                  onClick={handleConfirmConvert}
                >
                  Convert to Client
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

