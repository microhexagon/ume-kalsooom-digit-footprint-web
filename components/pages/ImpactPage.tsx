import Card from '../Card'

export default function ImpactPage() {
  return (
    <div className="container mx-auto px-4 py-16 relative z-10 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="font-orbitron text-5xl font-black text-gradient mb-4">
          Impact of Your Digital Footprint
        </h2>
        <p className="text-xl text-gray-400">How it affects your real life</p>
      </div>

      {/* Negative Impacts */}
      <div className="bg-gradient-to-r from-accent-pink/10 to-accent-purple/10 border-l-4 border-accent-pink p-8 rounded-2xl mb-8">
        <h3 className="text-accent-pink text-2xl font-bold mb-4">⚠️ Negative Impacts</h3>
        <ul className="space-y-3 text-gray-300">
          <li className="flex items-start">
            <span className="text-accent-pink mr-3">▶</span>
            <span><strong className="text-accent-cyan">Privacy Loss:</strong> Your personal information can fall into the wrong hands and be misused</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-pink mr-3">▶</span>
            <span><strong className="text-accent-cyan">Identity Theft:</strong> Criminals can use your data to steal your identity and commit fraud</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-pink mr-3">▶</span>
            <span><strong className="text-accent-cyan">Job Opportunities:</strong> Employers may find old embarrassing posts that affect hiring decisions</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-pink mr-3">▶</span>
            <span><strong className="text-accent-cyan">Cyberbullying:</strong> Your information can be used to harass or bully you online</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-pink mr-3">▶</span>
            <span><strong className="text-accent-cyan">Targeted Ads:</strong> Companies track you to show personalized ads and manipulate your buying decisions</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-pink mr-3">▶</span>
            <span><strong className="text-accent-cyan">Reputation Damage:</strong> One bad post can ruin your reputation permanently</span>
          </li>
        </ul>
      </div>

      {/* Positive Impacts */}
      <div className="bg-gradient-to-r from-accent-cyan/10 to-accent-purple/10 border-l-4 border-accent-cyan p-8 rounded-2xl mb-12">
        <h3 className="text-accent-cyan text-2xl font-bold mb-4">✅ Positive Impacts</h3>
        <ul className="space-y-3 text-gray-300">
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span><strong className="text-accent-purple">Career Growth:</strong> A professional LinkedIn profile can lead to job opportunities</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span><strong className="text-accent-purple">Personal Branding:</strong> Build a positive online reputation in your field</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span><strong className="text-accent-purple">Networking:</strong> Connect with people worldwide who share your interests</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span><strong className="text-accent-purple">Memory Keeping:</strong> Photos and posts preserve your precious memories</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span><strong className="text-accent-purple">Learning Opportunities:</strong> Online profiles can help you access educational resources</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span><strong className="text-accent-purple">Community Building:</strong> Find and join communities that support your goals</span>
          </li>
        </ul>
      </div>

      {/* Impact Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        <Card icon="👨‍💼" title="Employment Impact">
          <p><span className="text-accent-cyan font-semibold">70% of employers</span> check your social media before hiring. Inappropriate photos, offensive comments, or unprofessional behavior online can cost you your dream job.</p>
        </Card>

        <Card icon="🎓" title="Education Impact">
          <p>Universities and colleges review your online presence. Negative content can affect your admission chances, scholarships, and academic opportunities.</p>
        </Card>

        <Card icon="💰" title="Financial Impact">
          <p>Your online data is valuable and can be sold. Hackers may access your financial information, or companies may use your data to increase prices just for you.</p>
        </Card>

        <Card icon="👥" title="Relationship Impact">
          <p>What you post can affect your personal relationships. Partners, friends, and family members can see everything you share online.</p>
        </Card>

        <Card icon="🏠" title="Safety Impact">
          <p>Sharing too much location information or personal details can put your physical safety at risk from stalkers or criminals.</p>
        </Card>

        <Card icon="😌" title="Mental Health Impact">
          <p>Constant online presence and comparing yourself to others can lead to stress, anxiety, and depression. Your digital footprint affects your well-being.</p>
        </Card>
      </div>

      {/* Real-Life Example */}
      <div className="bg-gradient-to-r from-accent-pink/15 to-accent-purple/15 border-l-4 border-accent-pink p-8 rounded-2xl">
        <h3 className="text-accent-pink text-2xl font-bold mb-4">🎯 Real-Life Example</h3>
        <p className="text-gray-200 text-lg leading-relaxed">
          A college student posted party photos on Instagram. Five years later, she was rejected from her dream job because the company found those old photos during a background check. The photos were deleted, but they had already been saved and shared by others. This shows how your digital footprint can follow you forever!
        </p>
      </div>
    </div>
  )
}
