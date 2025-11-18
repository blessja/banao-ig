import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Clock, Users, RotateCcw, Lock, Calendar, Info } from 'lucide-react';

interface Candidate {
  name: string;
  status: 'Completed' | 'No Show' | 'Scheduled';
  duration: number;
  refund: number;
}

interface Round {
  id: number;
  name: string;
  duration: number;
  candidates: Candidate[];
  totalMinutesUsed: number;
  totalMinutesRefunded: number;
  minutesHeld: number;
}

interface Interview {
  id: string;
  title: string;
  date: string;
  totalCandidates: number;
  totalMinutesUsed: number;
  totalMinutesRefunded: number;
  minutesHeld: number;
  rounds: Round[];
}

const Tab4 = () => {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [selectedMonth, setSelectedMonth] = useState('This Month');

  // Static demo data
  const usageSummary = {
    totalTimeUsed: 1240,
    creditsRefunded: 340,
    creditsHeld: 180
  };

  const interviews: Interview[] = [
    {
      id: 'python-automation-v1',
      title: 'Python Automation V1',
      date: 'Jan 25',
      totalCandidates: 3,
      totalMinutesUsed: 360,
      totalMinutesRefunded: 120,
      minutesHeld: 10,
      rounds: [
        {
          id: 1,
          name: 'Round 1 - 45 minutes',
          duration: 45,
          candidates: [
            { name: 'Paramvir Singh Chadda', status: 'Completed', duration: 40, refund: 5 },
            { name: 'Harsh Bardhan Mangraj', status: 'No Show', duration: 0, refund: 45 },
            { name: 'Lokesh Kumar', status: 'Completed', duration: 50, refund: 0 }
          ],
          totalMinutesUsed: 90,
          totalMinutesRefunded: 50,
          minutesHeld: 0
        },
        {
          id: 2,
          name: 'Round 2 - 60 minutes',
          duration: 60,
          candidates: [
            { name: 'Paramvir Singh Chadda', status: 'Completed', duration: 45, refund: 15 },
            { name: 'Harsh Bardhan Mangraj', status: 'No Show', duration: 0, refund: 60 },
            { name: 'Harsh Bardhan Mangraj', status: 'No Show', duration: 0, refund: 60 },
            { name: 'Lokesh Kumar', status: 'Scheduled', duration: 60, refund: 0 },
            { name: 'Lokesh Kumar', status: 'Completed', duration: 53, refund: 7 }
          ],
          totalMinutesUsed: 158,
          totalMinutesRefunded: 142,
          minutesHeld: 60
        },
        {
          id: 3,
          name: 'Round 3 - 50 minutes',
          duration: 50,
          candidates: [
            { name: 'Paramvir Singh Chadda', status: 'Completed', duration: 50, refund: 0 },
            { name: 'Harsh Bardhan Mangraj', status: 'No Show', duration: 0, refund: 50 },
            { name: 'Lokesh Kumar', status: 'Scheduled', duration: 50, refund: 0 },
            { name: 'Lokesh Kumar', status: 'Scheduled', duration: 50, refund: 0 },
            { name: 'Lokesh Kumar', status: 'No Show', duration: 0, refund: 50 },
            { name: 'Lokesh Kumar', status: 'Completed', duration: 30, refund: 20 }
          ],
          totalMinutesUsed: 180,
          totalMinutesRefunded: 120,
          minutesHeld: 100
        }
      ]
    },
    {
      id: 'frontend-developer',
      title: 'Frontend Developer',
      date: 'Jan 25',
      totalCandidates: 3,
      totalMinutesUsed: 360,
      totalMinutesRefunded: 120,
      minutesHeld: 10,
      rounds: []
    },
    {
      id: 'saas-platform-1',
      title: 'Saas Platform',
      date: 'May 25',
      totalCandidates: 3,
      totalMinutesUsed: 360,
      totalMinutesRefunded: 120,
      minutesHeld: 0,
      rounds: []
    },
    {
      id: 'saas-platform-2',
      title: 'Saas Platform',
      date: 'Feb 25',
      totalCandidates: 3,
      totalMinutesUsed: 360,
      totalMinutesRefunded: 0,
      minutesHeld: 10,
      rounds: []
    },
    {
      id: 'saas-platform-3',
      title: 'Saas Platform',
      date: 'Oct 25',
      totalCandidates: 3,
      totalMinutesUsed: 360,
      totalMinutesRefunded: 120,
      minutesHeld: 10,
      rounds: []
    }
  ];

  const toggleExpanded = (id: string) => {
    setExpandedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-50 text-green-700 border border-green-200';
      case 'No Show': return 'bg-red-50 text-red-700 border border-red-200';
      case 'Scheduled': return 'bg-gray-50 text-gray-700 border border-gray-200';
      default: return 'bg-gray-50 text-gray-700 border border-gray-200';
    }
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-500';
      case 'No Show': return 'bg-red-500';
      case 'Scheduled': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="py-6 min-h-screen max-w-7xl mx-auto">
      {/* Usage Summary Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Usage Summary</h2>
          <div className="flex items-center px-1.5 border border-[#CCCCCC] shadow-[1px_2px_0px_0px_rgba(0,0,0,0.08)] rounded-[8px]">
            <select 
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="py-1.5 bg-white text-[16px] text-[#999999] appearance-none border-none outline-none cursor-pointer"
              style={{
                backgroundImage: 'none',
                WebkitAppearance: 'none',
                MozAppearance: 'none',
              }}
            >
              <option>This Month</option>
              <option>Last Month</option>
              <option>Last 3 Months</option>
            </select>
            <Calendar className="h-6 w-6 mr-1 text-[#999999]" />
          </div>
        </div>

        {/* Usage Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 border border-[#CCCCCC]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total Time Used</span>
              <Info className="h-4 w-4 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-blue-600 mb-1">{usageSummary.totalTimeUsed} mins</div>
            <div className="text-xs text-gray-500">Attempted minutes</div>
          </div>

          <div className="bg-white rounded-lg p-6 border border-[#CCCCCC]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Credits Refunded</span>
              <Info className="h-4 w-4 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-green-600">+{usageSummary.creditsRefunded} mins</div>
            <div className="text-xs text-gray-500">From early exits or no-shows</div>
          </div>

          <div className="bg-white rounded-lg p-6 border border-[#CCCCCC]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Credits Held</span>

              <div className="relative group">
                <Info className="h-4 w-4 text-gray-400 cursor-pointer" />
                <div className="absolute right-0 top-6 z-20 hidden group-hover:block bg-white rounded-lg border border-[#CCCCCC] shadow-[1px_2px_1px_0px_rgba(0,0,0,0.08)] w-[254px] px-4 py-[10px]">
                  <ul className="text-xs text-gray-600 space-y-3 list-disc list-inside">
                    <li>4 scheduled interviews</li>
                    <li>3 pending assessments</li>
                    <li>1 screening scheduled</li>
                  </ul>
                  {/* Arrow pointer */}
                  <div className="absolute -top-1 right-2 w-2 h-2 bg-white border-l border-t border-[#CCCCCC] rotate-45"></div>
                </div>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-600">{usageSummary.creditsHeld} mins</div>
            <div className="text-xs text-gray-500">For upcoming interviews</div>
          </div>
        </div>
      </div>

      {/* Interview List */}
      <div className="space-y-4">
        {interviews.map((interview) => (
          <div key={interview.id} className="bg-white rounded-lg border border-[#CCCCCC] overflow-hidden">
            <div 
              className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => toggleExpanded(interview.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {expandedItems.includes(interview.id) ? (
                    <ChevronDown className="h-5 w-5 text-gray-400" />
                  ) : (
                    <ChevronRight className="h-5 w-5 text-gray-400" />
                  )}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">{interview.title}</h3>
                    <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{interview.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span>{interview.totalCandidates} Candidates</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{interview.totalMinutesUsed} Minutes Used</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <RotateCcw className="h-3 w-3" />
                        <span>+{interview.totalMinutesRefunded} minutes refunded</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Lock className="h-3 w-3" />
                        <span>{interview.minutesHeld} minutes held</span>
                      </div>
                    </div>
                  </div>
                </div>
                <button className="text-gray-500 text-sm hover:text-gray-700">
                  {expandedItems.includes(interview.id) ? (
                    "Click to collapse"
                  ) : "Click to expands"}
                </button>
              </div>
            </div>

            {/* Expanded Content */}
            {expandedItems.includes(interview.id) && interview.rounds.length > 0 && (
              <div className="border-t border-[#CCCCCC]">
                <div className="p-5">

                  {/* Rounds */}
                  <div className="space-y-6">
                    {interview.rounds.map((round) => (
                      <div key={round.id} className="bg-white border border-[#CCCCCC] rounded-lg overflow-hidden">
                        <div className="flex flex-col items-left px-5 py-2 justify-between bg-white border-b border-[#CCCCCC]">
                          <h5 className="font-medium text-gray-900">{round.name}</h5>
                          <div className="flex items-center space-x-12 mt-3 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              <span>{round.candidates.length} Candidates</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{round.totalMinutesUsed} Total minutes used</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <RotateCcw className="h-3 w-3" />
                              <span>+{round.totalMinutesRefunded} minutes refunded</span>
                            </div>
                            {round.minutesHeld > 0 && (
                              <div className="flex items-center gap-1">
                                <Lock className="h-3 w-3" />
                                <span>{round.minutesHeld} minutes held</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Candidates */}
                        <div className="space-y-4 p-5 bg-[#F6F6F7]">
                          {round.candidates.map((candidate, index) => (
                            <div key={index} className="grid grid-cols-12 gap-4 items-center bg-white p-3 rounded-lg border border-[#CCCCCC] shadow-[1px_2px_0px_0px_rgba(0,0,0,0.08)]">
                              {/* Status dot and name section - takes 6 columns */}
                              <div className="col-span-3 flex items-center space-x-3">
                                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${getStatusDot(candidate.status)}`}></div>
                                <span className="font-medium text-gray-900 truncate">{candidate.name}</span>
                              </div>
                              {/* Status badge - takes 2 columns */}
                              <div className="col-span-2">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(candidate.status)}`}>
                                  {candidate.status}
                                </span>
                              </div>
                              <div className="col-span-2 flex items-center gap-1 text-sm text-gray-500">
                                <Clock className="h-3 w-3 flex-shrink-0" />
                                <span>{candidate.duration} mins</span>
                              </div>
                              <div className="col-span-2">
                                {candidate.refund > 0 && (
                                  <div className="flex items-center gap-1 text-sm text-green-600">
                                    <RotateCcw className="h-3 w-3 flex-shrink-0" />
                                    <span className='whitespace-nowrap'>+{candidate.refund} mins</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tab4;