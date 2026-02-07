'use client'

export default function OptimizeSection() {
  const optimizationTips = [
    {
      icon: '🔐',
      title: 'Use Strong Passwords',
      description: 'Create unique passwords for each account with 12+ characters',
      impact: 'High Impact',
      color: 'from-cyan-400 to-blue-500'
    },
    {
      icon: '🛡️',
      title: 'Enable 2FA',
      description: 'Add an extra layer of security with two-factor authentication',
      impact: 'High Impact',
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: '🌐',
      title: 'Use VPN',
      description: 'Hide your IP address and encrypt your internet connection',
      impact: 'Medium Impact',
      color: 'from-pink-400 to-orange-500'
    },
    {
      icon: '🍪',
      title: 'Clear Cookies',
      description: 'Regularly delete cookies and browsing data',
      impact: 'Medium Impact',
      color: 'from-green-400 to-cyan-500'
    },
    {
      icon: '📍',
      title: 'Disable Location',
      description: 'Turn off location services when not needed',
      impact: 'High Impact',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: '🔍',
      title: 'Review Privacy Settings',
      description: 'Check and update privacy settings on all platforms',
      impact: 'High Impact',
      color: 'from-blue-400 to-purple-500'
    }
  ]

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-32 pb-16">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Optimize Your
            </span>
            <br />
            <span className="text-white">Digital Privacy</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Take control of your digital footprint with these actionable steps
          </p>
        </div>

        {/* Optimization Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {optimizationTips.map((tip, index) => (
            <div
              key={index}
              className="group bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-white/30 transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${tip.color} rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {tip.icon}
              </div>
              <h3 className="text-white text-xl font-bold mb-3">{tip.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-4">{tip.description}</p>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${
                  tip.impact === 'High Impact' ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'
                }`}></div>
                <span className={`text-sm font-semibold ${
                  tip.impact === 'High Impact' ? 'text-green-400' : 'text-yellow-400'
                }`}>
                  {tip.impact}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Privacy Checklist */}
        <div className="bg-black/40 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-8 mb-8">
          <h3 className="text-2xl font-bold text-white mb-6">Quick Privacy Checklist</h3>
          <div className="space-y-4">
            {[
              { task: 'Update all passwords to strong, unique ones', completed: true },
              { task: 'Enable two-factor authentication on all accounts', completed: true },
              { task: 'Review app permissions on your phone', completed: false },
              { task: 'Clear browser cookies and cache', completed: false },
              { task: 'Check privacy settings on social media', completed: true },
              { task: 'Install a reputable VPN service', completed: false }
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 cursor-pointer"
              >
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center border-2 ${
                  item.completed 
                    ? 'bg-gradient-to-br from-cyan-400 to-blue-500 border-cyan-400' 
                    : 'border-gray-600'
                }`}>
                  {item.completed && (
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div className={`flex-1 ${item.completed ? 'text-gray-400 line-through' : 'text-white'}`}>
                  {item.task}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <div className="text-sm text-gray-400 mb-2">Privacy Progress</div>
            <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full w-1/2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full animate-progress"></div>
            </div>
            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mt-2">
              50% Complete
            </div>
          </div>
        </div>

        {/* Recommended Tools */}
        <div className="bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-cyan-500/10 border border-purple-500/30 rounded-3xl p-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Recommended Privacy Tools</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-black/40 backdrop-blur-xl rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="text-4xl mb-3">🔒</div>
              <h4 className="text-white font-bold mb-2">Password Managers</h4>
              <p className="text-gray-400 text-sm">LastPass, 1Password, Bitwarden</p>
            </div>
            <div className="bg-black/40 backdrop-blur-xl rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="text-4xl mb-3">🌐</div>
              <h4 className="text-white font-bold mb-2">VPN Services</h4>
              <p className="text-gray-400 text-sm">NordVPN, ExpressVPN, ProtonVPN</p>
            </div>
            <div className="bg-black/40 backdrop-blur-xl rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="text-4xl mb-3">🛡️</div>
              <h4 className="text-white font-bold mb-2">Ad Blockers</h4>
              <p className="text-gray-400 text-sm">uBlock Origin, Privacy Badger</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
