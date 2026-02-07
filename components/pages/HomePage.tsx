import Card from '../Card'

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-16 relative z-10">
      {/* Hero Section */}
      <div className="text-center py-24">
        <h1 className="font-orbitron text-6xl md:text-7xl font-black text-gradient mb-6 animate-glow">
          DIGITAL FOOTPRINT
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-4 leading-relaxed">
          Every click, every post, every search - you leave a digital trace
        </p>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Learn how to protect your online privacy and manage your digital identity
        </p>

        {/* Footprint Visualization */}
        <div className="bg-secondary-dark/40 backdrop-blur-lg rounded-2xl p-12 mt-12 border-2 border-dashed border-accent-cyan/40">
          <h3 className="text-accent-cyan text-2xl font-bold mb-8">Your Digital Journey</h3>
          <div className="flex justify-center gap-4 flex-wrap">
            {['🔍', '📱', '💬', '🛒', '👣'].map((emoji, index) => (
              <div
                key={index}
                className="w-16 h-16 bg-gradient-to-br from-accent-purple to-accent-pink rounded-full flex items-center justify-center text-2xl animate-scale-in opacity-0"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {emoji}
              </div>
            ))}
          </div>
          <p className="text-gray-400 mt-6">Every online activity creates a permanent digital trail</p>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid md:grid-cols-3 gap-8 mt-12">
        <Card icon="🌐" title="Your Digital Mark">
          <p>Everything you do online creates a digital trail that shows your identity, behavior, and preferences to others.</p>
        </Card>

        <Card icon="🔒" title="Privacy Matters">
          <p>Your digital data is valuable. Learn who is collecting your information and why it's important to protect it.</p>
        </Card>

        <Card icon="⚡" title="Long-Term Effects">
          <p>Your online activities can have lasting impacts on your reputation, career opportunities, and future.</p>
        </Card>
      </div>
    </div>
  )
}
