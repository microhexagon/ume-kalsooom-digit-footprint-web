'use client'

export default function AboutSection() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-32 pb-16">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
              About
            </span>
            <br />
            <span className="text-white">Digital Footprint</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Understanding the importance of your online presence
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* What is Digital Footprint */}
          <div className="bg-black/40 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-8">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center text-3xl mb-6">
              👣
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">What is Digital Footprint?</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Your digital footprint is the trail of data you leave behind when using the internet. It includes:
            </p>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1">▶</span>
                <span>Websites you visit and searches you make</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1">▶</span>
                <span>Social media posts and interactions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1">▶</span>
                <span>Online purchases and transactions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1">▶</span>
                <span>Location data from your devices</span>
              </li>
            </ul>
          </div>

          {/* Why It Matters */}
          <div className="bg-black/40 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center text-3xl mb-6">
              ⚠️
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">Why It Matters</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Your digital footprint can have real-world consequences:
            </p>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">▶</span>
                <span>Employers often check social media before hiring</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">▶</span>
                <span>Your data can be sold to advertisers</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">▶</span>
                <span>Identity theft and fraud risks</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">▶</span>
                <span>Permanent online reputation impact</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-cyan-500/10 border border-pink-500/30 rounded-3xl p-8 mb-8">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Digital Footprint Statistics</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-2">
                70%
              </div>
              <div className="text-gray-400 text-sm">of employers check social media</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                2.5
              </div>
              <div className="text-gray-400 text-sm">quintillion bytes created daily</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-400 mb-2">
                92%
              </div>
              <div className="text-gray-400 text-sm">of companies use data tracking</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400 mb-2">
                $200B
              </div>
              <div className="text-gray-400 text-sm">digital advertising industry value</div>
            </div>
          </div>
        </div>

        {/* Our Mission */}
        <div className="bg-black/40 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 via-purple-400 to-pink-400 rounded-full flex items-center justify-center text-4xl mb-6 mx-auto">
              🎯
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              We believe everyone deserves to understand and control their digital presence. Our mission is to educate, empower, and protect users in the digital age.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 px-6 py-3 rounded-full border border-cyan-500/30">
                <span className="text-cyan-400 font-semibold">Education</span>
              </div>
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 px-6 py-3 rounded-full border border-purple-500/30">
                <span className="text-purple-400 font-semibold">Privacy</span>
              </div>
              <div className="bg-gradient-to-r from-pink-500/20 to-orange-500/20 px-6 py-3 rounded-full border border-pink-500/30">
                <span className="text-pink-400 font-semibold">Security</span>
              </div>
              <div className="bg-gradient-to-r from-green-500/20 to-cyan-500/20 px-6 py-3 rounded-full border border-green-500/30">
                <span className="text-green-400 font-semibold">Awareness</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-lg mb-6">
            Ready to take control of your digital footprint?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full font-bold text-white hover:scale-105 transition-transform duration-300 shadow-lg shadow-cyan-500/50">
              Start Tracking Now
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full font-bold text-white hover:bg-white/20 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
