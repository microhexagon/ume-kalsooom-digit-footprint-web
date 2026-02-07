'use client'

export default function TrackSection() {
  const trackingItems = [
    {
      icon: '🌐',
      title: 'Browsing Activity',
      description: 'Every website you visit leaves a trace',
      gradient: 'from-cyan-400 to-blue-500'
    },
    {
      icon: '📱',
      title: 'Device Information',
      description: 'Your device fingerprint is unique',
      gradient: 'from-purple-400 to-pink-500'
    },
    {
      icon: '📍',
      title: 'Location Data',
      description: 'GPS and IP-based location tracking',
      gradient: 'from-pink-400 to-orange-500'
    },
    {
      icon: '🔒',
      title: 'Login Sessions',
      description: 'Track all your active sessions',
      gradient: 'from-green-400 to-cyan-500'
    },
    {
      icon: '🛒',
      title: 'Shopping Habits',
      description: 'Purchase history and preferences',
      gradient: 'from-yellow-400 to-orange-500'
    },
    {
      icon: '💬',
      title: 'Social Interactions',
      description: 'Posts, comments, and engagement',
      gradient: 'from-blue-400 to-purple-500'
    }
  ]

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-32 pb-16">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400">
              Track Your
            </span>
            <br />
            <span className="text-white">Digital Footprint</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            See exactly what data you're leaving behind with every click
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trackingItems.map((item, index) => (
            <div
              key={index}
              className="group bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-white/30 transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              <h3 className="text-white text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.description}</p>
              
              {/* Progress Bar */}
              <div className="mt-6 h-2 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${item.gradient} rounded-full animate-progress`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Real-time Stats */}
        <div className="mt-16 bg-black/40 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Real-Time Tracking</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-400 mb-2">
                247
              </div>
              <div className="text-gray-400">Sites Visited</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-2">
                1.2GB
              </div>
              <div className="text-gray-400">Data Collected</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                43
              </div>
              <div className="text-gray-400">Active Trackers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400 mb-2">
                89%
              </div>
              <div className="text-gray-400">Privacy Score</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
