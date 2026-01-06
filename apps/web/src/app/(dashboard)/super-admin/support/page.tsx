'use client'

import { LifeBuoy, MessageSquare, Clock, AlertCircle, CheckCircle2, Search, Filter } from 'lucide-react'
import { Button, Card, Input, Badge } from '@/components/ui'
import { MOCK_SUPPORT_TICKETS } from '@/lib/mock-data'

export default function SupportPage() {
    const tickets = MOCK_SUPPORT_TICKETS

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-h2 text-text-primary">Support & Operations</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Resolve studio issues and monitor platform health alerts.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" icon={Clock}>History</Button>
                    <Button variant="primary" icon={MessageSquare}>Shared Inbox</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-6 bg-white shadow-sm border-white/20">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-status-error/10 rounded-xl">
                            <AlertCircle className="h-6 w-6 text-status-error" />
                        </div>
                        <div>
                            <p className="text-label text-text-secondary">Critical Tickets</p>
                            <p className="text-h3 text-text-primary">3</p>
                        </div>
                    </div>
                </Card>
                <Card className="p-6 bg-white shadow-sm border-white/20">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-sage-tint rounded-xl">
                            <MessageSquare className="h-6 w-6 text-sage-deep" />
                        </div>
                        <div>
                            <p className="text-label text-text-secondary">Open Tickets</p>
                            <p className="text-h3 text-text-primary">12</p>
                        </div>
                    </div>
                </Card>
                <Card className="p-6 bg-white shadow-sm border-white/20">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-status-success/10 rounded-xl">
                            <CheckCircle2 className="h-6 w-6 text-status-success" />
                        </div>
                        <div>
                            <p className="text-label text-text-secondary">Avg. Response Time</p>
                            <p className="text-h3 text-text-primary">1.2h</p>
                        </div>
                    </div>
                </Card>
            </div>

            <Card className="overflow-hidden border-white/20">
                <div className="px-6 py-4 border-b border-sage/10 flex items-center justify-between bg-sage-tint/10">
                    <h3 className="text-h3 text-text-primary font-medium">Recent Tickets</h3>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="sm" icon={Filter}>Filter</Button>
                    </div>
                </div>
                <div className="divide-y divide-sage/5">
                    {tickets.map((ticket) => (
                        <div key={ticket.id} className="p-6 hover:bg-sage-tint/5 transition-colors flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`w-2 h-2 rounded-full ${ticket.priority === 'High' ? 'bg-status-error' : ticket.priority === 'Medium' ? 'bg-status-warning' : 'bg-status-success'
                                    }`} />
                                <div>
                                    <p className="text-body font-medium text-text-primary">
                                        <span className="text-text-disabled mr-2">#{ticket.id}</span>
                                        {ticket.subject}
                                    </p>
                                    <p className="text-body-sm text-text-secondary">
                                        From {ticket.user} · {ticket.time}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <Badge variant={ticket.status === 'Open' ? 'error' : ticket.status === 'In Progress' ? 'warning' : 'success'}>
                                    {ticket.status}
                                </Badge>
                                <Button variant="ghost" size="sm">Open</Button>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="p-4 border-t border-sage/10 text-center">
                    <Button variant="ghost" size="sm">View All Tickets</Button>
                </div>
            </Card>
        </div>
    )
}
