'use client'

export default function AnalyzeSection() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-32 pb-16">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Analyze Your
            </span>
            <br />
            <span className="text-white">Digital Impact</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Understand how your online activity shapes your digital identity
          </p>
        </div>

        {/* Analysis Dashboard */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Privacy Score */}
          <div className="bg-black/40 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Privacy Score</h3>
            <div className="flex items-center justify-center mb-6">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="80" fill="none" stroke="#1f2937" strokeWidth="20" />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="url(#scoreGradient)"
                    strokeWidth="20"
                    strokeDasharray="450 502"
                    strokeLinecap="round"
                    className="animate-draw-circle"
                  />
                  <defs>
                    <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="50%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                    89
                  </div>
                  <div className="text-gray-400 text-sm">out of 100</div>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Data Protection</span>
                <span className="text-cyan-400 font-semibold">Excellent</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Cookie Management</span>
                <span className="text-yellow-400 font-semibold">Good</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Location Privacy</span>
                <span className="text-green-400 font-semibold">Very Good</span>
              </div>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="bg-black/40 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {[
                { time: '2 mins ago', action: 'Visited Facebook', risk: 'low' },
                { time: '15 mins ago', action: 'Shared location data', risk: 'medium' },
                { time: '1 hour ago', action: 'Online shopping', risk: 'low' },
                { time: '3 hours ago', action: 'Public WiFi connection', risk: 'high' },
                { time: '5 hours ago', action: 'Downloaded app', risk: 'medium' }
              ].map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300"
                >
                  <div className={`w-3 h-3 rounded-full ${
                    activity.risk === 'high' ? 'bg-red-500 animate-pulse' :
                    activity.risk === 'medium' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`}></div>
                  <div className="flex-1">
                    <div className="text-white font-semibold">{activity.action}</div>
                    <div className="text-gray-500 text-sm">{activity.time}</div>
                  </div>
                  <div className={`text-xs px-3 py-1 rounded-full ${
                    activity.risk === 'high' ? 'bg-red-500/20 text-red-400' :
                    activity.risk === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {activity.risk}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Data Breakdown */}
        <div className="bg-black/40 backdrop-blur-xl border border-pink-500/30 rounded-3xl p-8">
          <h3 className="text-2xl font-bold text-white mb-6">Data Collection Breakdown</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center">
                <span className="text-3xl">🌐</span>
              </div>
              <div className="text-3xl font-bold text-cyan-400 mb-1">32%</div>
              <div className="text-gray-400 text-sm">Browsing</div>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center">
                <span className="text-3xl">📱</span>
              </div>
              <div className="text-3xl font-bold text-purple-400 mb-1">28%</div>
              <div className="text-gray-400 text-sm">Apps</div>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-pink-400 to-orange-500 rounded-2xl flex items-center justify-center">
                <span className="text-3xl">📍</span>
              </div>
              <div className="text-3xl font-bold text-pink-400 mb-1">24%</div>
              <div className="text-gray-400 text-sm">Location</div>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-green-400 to-cyan-500 rounded-2xl flex items-center justify-center">
                <span className="text-3xl">💬</span>
              </div>
              <div className="text-3xl font-bold text-green-400 mb-1">16%</div>
              <div className="text-gray-400 text-sm">Social</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
