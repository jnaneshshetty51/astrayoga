'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Calendar,
  Clock,
  Users,
  CheckCircle,
  IndianRupee,
  MapPin,
  TrendingUp,
  Star,
  Loader2,
  Award,
  MessageSquare,
  Search,
  ChevronRight,
  TrendingDown,
  Activity,
  UserCheck
} from 'lucide-react'
import { Card, CardHeader, Badge, Avatar, Button, StatCard, Input } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { useInstructorDashboardStats } from '@/hooks/useInstructors'
import { useClasses } from '@/hooks/useClasses'
import { useInstructorActions, useSubRequests } from '@/hooks/useInstructorActions'
import { format } from 'date-fns'

export default function InstructorDashboard() {
  const { user } = useAuth()
  const today = new Date().toISOString().split('T')[0]

  const { data: stats, isLoading: statsLoading } = useInstructorDashboardStats()
  const { data: todaysClasses, isLoading: classesLoading } = useClasses({
    instructorId: user?.id,
    date: today
  })
  const { data: subRequests } = useSubRequests()
  const { addNote, getSocialPack } = useInstructorActions()

  const [activeTab, setActiveTab] = useState<'schedule' | 'marketplace' | 'performance'>('schedule')
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null)
  const [noteContent, setNoteContent] = useState('')

  const isLoading = statsLoading || classesLoading

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 text-sage animate-spin mb-4" />
        <p className="text-body text-text-secondary">Loading your command center...</p>
      </div>
    )
  }

  const dashboardStats = {
    todaysClassCount: stats?.todaysClassCount || 0,
    weeklyClassCount: stats?.weeklyClassCount || 0,
    weeklyEarnings: stats?.weeklyEarnings || 0,
    performance: stats?.performance || {
      rating: 5.0,
      totalReviews: 0,
      reliability: 100,
      popularity: 0,
    },
    recentReviews: stats?.recentReviews || []
  }

  const classesList = Array.isArray(todaysClasses) ? todaysClasses : []

  // Mock data for student insights if no real data yet
  const studentInsights = [
    { id: '1', name: 'Zoe Winters', sessions: 24, lastNote: 'Focus on shoulder alignment', level: 'Intermediate' },
    { id: '2', name: 'Marcus Chen', sessions: 8, lastNote: 'Lower back sensitivity', level: 'Beginner' },
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Premium Hero Section */}
      <div className="bg-gradient-to-br from-sage-deep to-sage-dark rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-sage-tint/10 rounded-full -ml-24 -mb-24 blur-2xl" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <Badge variant="neutral" className="bg-white/10 text-white border-white/20 mb-2">Elite Instructor Level</Badge>
            <h1 className="text-4xl font-bold tracking-tight">Namaste, {user?.name?.split(' ')[0]}</h1>
            <p className="text-sage-tint/80 max-w-md text-lg">
              You're on track for your performance bonus this week. Keep flowing!
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 min-w-[280px]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-sage-tint uppercase tracking-wider">Weekly Bonus Progress</span>
              <Award className="h-5 w-5 text-sand-gold" />
            </div>
            <div className="flex items-end justify-between mb-2">
              <span className="text-3xl font-bold">₹{dashboardStats.weeklyEarnings.toLocaleString()}</span>
              <span className="text-sm text-sage-tint">Target: ₹15,000</span>
            </div>
            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sand-light to-sand-gold transition-all duration-1000"
                style={{ width: `${Math.min((dashboardStats.weeklyEarnings / 15000) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex gap-1 bg-sage-tint/30 p-1.5 rounded-2xl w-fit">
        <button
          onClick={() => setActiveTab('schedule')}
          className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'schedule' ? 'bg-white text-sage-deep shadow-sm' : 'text-text-secondary hover:text-sage-deep'}`}
        >
          Daily Flow
        </button>
        <button
          onClick={() => setActiveTab('marketplace')}
          className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'marketplace' ? 'bg-white text-sage-deep shadow-sm' : 'text-text-secondary hover:text-sage-deep'}`}
        >
          Substitute Market
        </button>
        <button
          onClick={() => setActiveTab('performance')}
          className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'performance' ? 'bg-white text-sage-deep shadow-sm' : 'text-text-secondary hover:text-sage-deep'}`}
        >
          Insights & Performance
        </button>
      </div>

      {activeTab === 'schedule' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content: Daily Classes */}
          <div className="lg:col-span-2 space-y-6">
            <Card padding="none" className="overflow-hidden border-sage/10 shadow-lg">
              <div className="p-6 bg-white border-b border-sage/5 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-text-primary">Today's Sessions</h2>
                  <p className="text-sm text-text-secondary">{format(new Date(), 'EEEE, MMMM do')}</p>
                </div>
                <Badge variant="neutral" className="border-sage/20 text-sage-deep">{classesList.length} Classes</Badge>
              </div>
              <div className="divide-y divide-sage/5">
                {classesList.length > 0 ? (
                  classesList.map((cls) => (
                    <div key={cls.id} className="p-6 hover:bg-sage-tint/20 transition-all group">
                      <div className="flex items-start justify-between">
                        <div className="flex gap-5">
                          <div className="w-16 h-16 rounded-2xl bg-sage-tint flex flex-col items-center justify-center shrink-0 border border-sage/10 group-hover:scale-105 transition-transform">
                            <span className="text-xs font-bold text-sage-deep uppercase tracking-tighter">Start</span>
                            <span className="text-lg font-black text-sage-dark leading-none">{format(new Date(cls.startTime), 'h:mm')}</span>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h3 className="text-lg font-bold text-text-primary">{cls.name}</h3>
                              <Badge variant={cls.status === 'COMPLETED' ? 'success' : 'info'} className="text-[10px] uppercase">
                                {cls.status}
                              </Badge>
                            </div>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-secondary">
                              <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-sage" /> {cls.location?.name || 'Main Studio'}</span>
                              <span className="flex items-center gap-1.5 font-medium text-sage-deep"><Users className="h-3.5 w-3.5" /> {cls._count?.bookings || 0}/{cls.capacity} Enrolled</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <Link href={`/classes/${cls.id}`}>
                            <Button variant="secondary" size="sm" className="rounded-xl border-sage/10 font-bold hover:bg-sage-deep hover:text-white">
                              Administer Flow
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-16 text-center space-y-4">
                    <div className="w-16 h-16 bg-sage-tint rounded-full flex items-center justify-center mx-auto text-sage-deep opacity-50">
                      <Calendar className="h-8 w-8" />
                    </div>
                    <p className="text-text-secondary font-medium">No sessions appearing in your flow today.</p>
                  </div>
                )}
              </div>
            </Card>

            {/* Quick Community Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-sand/30 border-sand-light/50 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-white rounded-lg shadow-sm text-sand-gold"><Activity className="h-5 w-5" /></div>
                  <h3 className="font-bold text-text-primary">Studio Pulse</h3>
                </div>
                <p className="text-sm text-text-secondary mb-4">Overall studio occupancy is up 12% this week. Great energy for your evening sessions!</p>
                <Link href="/analytics" className="text-sand-gold text-xs font-bold uppercase tracking-widest hover:underline">View Full Pulse</Link>
              </Card>
              <Card className="bg-sage-tint/30 border-sage/10 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-white rounded-lg shadow-sm text-sage-deep"><UserCheck className="h-5 w-5" /></div>
                  <h3 className="font-bold text-text-primary">Retention Win</h3>
                </div>
                <p className="text-sm text-text-secondary mb-4">85% of your students from last month have re-booked. Your connection score is in the top 5%.</p>
                <span className="text-sage-deep text-xs font-bold uppercase tracking-widest">Keep It Up!</span>
              </Card>
            </div>
          </div>

          {/* Right Sidebar: Student Insights */}
          <div className="space-y-6">
            <Card className="border-sage/10 shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-text-primary">Practitioner Briefing</h3>
                <Link href="/students" className="text-xs text-sage-deep font-bold hover:underline">View All</Link>
              </div>
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-tertiary" />
                <Input placeholder="Search students..." className="pl-9 bg-sage-tint/20 border-sage/5 rounded-xl h-10 text-sm" />
              </div>

              <div className="space-y-4">
                {studentInsights.map(student => (
                  <div
                    key={student.id}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${selectedStudent?.id === student.id ? 'bg-sage-tint border-sage' : 'bg-white border-sage/5 hover:border-sage/20'}`}
                    onClick={() => setSelectedStudent(student)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-text-primary">{student.name}</span>
                      <Badge variant="neutral" className="text-[10px] bg-white border-sage/10 text-sage-deep">{student.level}</Badge>
                    </div>
                    <p className="text-[11px] text-text-secondary line-clamp-1 italic">"{student.lastNote}"</p>
                    <div className="flex items-center gap-2 mt-3 text-[10px] text-text-disabled font-bold uppercase tracking-wider">
                      <Clock className="h-3 w-3" /> {student.sessions} Total Sessions
                    </div>
                  </div>
                ))}
              </div>

              {selectedStudent && (
                <div className="mt-8 pt-6 border-t border-sage/10 space-y-4 animate-in fade-in slide-in-from-top-2">
                  <h4 className="text-xs font-bold text-text-secondary uppercase tracking-widest">Private Note for {selectedStudent.name.split(' ')[0]}</h4>
                  <textarea
                    className="w-full h-24 p-3 bg-sage-tint/10 border border-sage/5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sage/20 transition-all"
                    placeholder="Add alignment tips or medical notes..."
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                  />
                  <Button
                    variant="primary"
                    className="w-full rounded-xl py-2 h-10 font-bold"
                    onClick={() => {
                      addNote.mutate({ studentId: selectedStudent.id, content: noteContent })
                      setNoteContent('')
                    }}
                    disabled={addNote.isPending || !noteContent}
                  >
                    {addNote.isPending ? 'Saving...' : 'Save Private Note'}
                  </Button>
                </div>
              )}
            </Card>

            {/* Platform Shoutout / MaaS Tip */}
            <Card className="bg-gradient-to-br from-sand-light/50 to-sand/20 border-none p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-10"><TrendingUp className="h-12 w-12" /></div>
              <h3 className="font-bold text-text-primary mb-2">Grow Your Brand</h3>
              <p className="text-xs text-text-secondary mb-4 leading-relaxed">Generated your personalized "Vinyasa Flow" social media pack. Boost your slots in one click.</p>
              <Button
                variant="outline"
                className="w-full bg-white/50 border-sand-gold/20 text-text-primary text-xs font-bold h-9 rounded-lg"
                onClick={() => getSocialPack.mutate()}
                disabled={getSocialPack.isPending}
              >
                {getSocialPack.isPending ? 'Generating...' : getSocialPack.isSuccess ? 'Pack Ready' : 'Get Social Pack'}
              </Button>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'marketplace' && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-black text-text-primary tracking-tight">Substitute Marketplace</h2>
              <p className="text-text-secondary mt-1">Class coverage and peer collaboration.</p>
            </div>
            <Button variant="primary" className="rounded-2xl px-6 py-6 h-auto font-black italic shadow-xl shadow-sage/20">
              POST A COVER REQUEST
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subRequests && subRequests.length > 0 ? (
              subRequests.map((req: any) => (
                <Card key={req.id} className="p-6 border-sage/10 hover:shadow-xl transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={req.class.instructor.name} src={req.class.instructor.avatar} className="h-10 w-10 ring-2 ring-sage-tint" />
                      <div>
                        <p className="text-sm font-bold text-text-primary">{req.class.instructor.name}</p>
                        <p className="text-[10px] text-text-secondary uppercase tracking-widest">Needs Coverage</p>
                      </div>
                    </div>
                    <Badge className="bg-sand-light text-sand-gold border-none">OPEN</Badge>
                  </div>
                  <div className="space-y-3 mb-6 p-4 bg-sage-tint/10 rounded-2xl">
                    <h4 className="font-bold text-sage-dark">{req.class.name}</h4>
                    <div className="space-y-1">
                      <p className="text-xs text-text-secondary flex items-center gap-2"><Calendar className="h-3 w-3" /> {format(new Date(req.class.startTime), 'MMM do, h:mm a')}</p>
                      <p className="text-xs text-text-secondary flex items-center gap-2"><MapPin className="h-3 w-3" /> {req.class.location.name}</p>
                    </div>
                  </div>
                  <Button variant="secondary" className="w-full rounded-xl font-bold group-hover:bg-sage group-hover:text-white transition-colors">
                    VOLUNTEER FOR THIS SLOT
                  </Button>
                </Card>
              ))
            ) : (
              <div className="col-span-full py-20 text-center border-2 border-dashed border-sage/10 rounded-3xl">
                <div className="w-16 h-16 bg-sage-tint/30 rounded-full flex items-center justify-center mx-auto text-sage-deep mb-4 opacity-50">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-text-primary">No Open Requests</h3>
                <p className="text-sm text-text-secondary">All sessions are currently covered. Check back later!</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'performance' && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <div>
            <h2 className="text-3xl font-black text-text-primary tracking-tight italic uppercase">Instructor Scorecard</h2>
            <p className="text-text-secondary mt-1">Data-driven performance insights from your practice.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Global Rating"
              value={dashboardStats.performance.rating.toFixed(1)}
              subtitle={`from ${dashboardStats.performance.totalReviews} reviews`}
              icon={Star}
              accent
            />
            <StatCard
              title="Reliability"
              value={`${dashboardStats.performance.reliability}%`}
              subtitle="Punctuality & consistency"
              icon={CheckCircle}
            />
            <StatCard
              title="Student Growth"
              value={`+${dashboardStats.performance.popularity}%`}
              subtitle="New student influx"
              icon={TrendingUp}
            />
            <StatCard
              title="Avg Sessions"
              value="12.4"
              subtitle="Per attendee / mo"
              icon={Activity}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-6 border-sage/10 shadow-lg">
              <h3 className="text-lg font-bold text-text-primary mb-6">Recent Practitioner Feedback</h3>
              <div className="space-y-6">
                {dashboardStats.recentReviews.length > 0 ? (
                  dashboardStats.recentReviews.map((review: any) => (
                    <div key={review.id} className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <Avatar name={review.userName} src={review.userAvatar} className="h-8 w-8" />
                          <div>
                            <p className="text-xs font-bold text-text-primary">{review.userName}</p>
                            <div className="flex gap-0.5">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`h-2.5 w-2.5 ${i < review.rating ? 'text-status-warning fill-status-warning' : 'text-sage-tint'}`} />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] text-text-disabled uppercase font-bold">{format(new Date(review.createdAt), 'MMM do')}</span>
                      </div>
                      <p className="text-sm text-text-secondary italic pl-11">"{review.comment}"</p>
                    </div>
                  ))
                ) : (
                  <p className="text-center py-10 text-text-secondary italic">No reviews yet. Keep shining!</p>
                )}
              </div>
            </Card>

            <Card className="p-6 border-sage/10 shadow-lg bg-gradient-to-br from-white to-sage-tint/10">
              <h3 className="text-lg font-bold text-text-primary mb-6">Retention Funnel</h3>
              <div className="space-y-8">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-text-secondary">
                    <span>Acquisition</span>
                    <span className="text-sage-deep">92%</span>
                  </div>
                  <div className="h-2 bg-sage-tint/40 rounded-full overflow-hidden">
                    <div className="h-full bg-sage shadow-sm" style={{ width: '92%' }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-text-secondary">
                    <span>Connection (3+ classes)</span>
                    <span className="text-sage-deep">74%</span>
                  </div>
                  <div className="h-2 bg-sage-tint/40 rounded-full overflow-hidden">
                    <div className="h-full bg-sage shadow-sm" style={{ width: '74%' }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-text-secondary">
                    <span>Advocacy (Reviews/Referrals)</span>
                    <span className="text-sage-deep">38%</span>
                  </div>
                  <div className="h-2 bg-sage-tint/40 rounded-full overflow-hidden">
                    <div className="h-full bg-sand-gold shadow-sm" style={{ width: '38%' }} />
                  </div>
                </div>
              </div>
              <div className="mt-8 p-4 bg-white/50 border border-sage/5 rounded-2xl italic text-xs text-text-secondary">
                <p><strong>Coach Tip:</strong> Students who receive 1-on-1 alignment notes are 45% more likely to reach the "Advocacy" stage. Use your <strong>Student Briefing</strong> panel to boost retention.</p>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}


