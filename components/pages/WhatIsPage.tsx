import Card from '../Card'

export default function WhatIsPage() {
  return (
    <div className="container mx-auto px-4 py-16 relative z-10 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="font-orbitron text-5xl font-black text-gradient mb-4">
          What is Digital Footprint?
        </h2>
        <p className="text-xl text-gray-400">Understanding your online presence</p>
      </div>

      {/* Definition Box */}
      <div className="bg-secondary-dark/60 backdrop-blur-lg border-l-4 border-accent-cyan p-8 rounded-2xl mb-8 shadow-xl">
        <h3 className="text-accent-cyan text-2xl font-bold mb-4">Simple Definition</h3>
        <p className="text-gray-300 leading-relaxed text-lg">
          A <span className="text-accent-cyan font-semibold">digital footprint</span> is all the information and data you leave behind when you use the internet. It's like footprints in the sand - every website you visit, every message you send, and every photo you upload creates a record of your online activities.
        </p>
      </div>

      {/* Active vs Passive */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <Card icon="📧" title="Active Footprint">
          <p className="font-semibold mb-3">Information you share on purpose:</p>
          <ul className="space-y-2">
            <li>• Social media posts and comments</li>
            <li>• Emails you send</li>
            <li>• Online forms you fill out</li>
            <li>• Photos and videos you upload</li>
            <li>• Reviews and ratings you write</li>
          </ul>
        </Card>

        <Card icon="👁️" title="Passive Footprint">
          <p className="font-semibold mb-3">Data collected without you knowing:</p>
          <ul className="space-y-2">
            <li>• Your IP address (computer location)</li>
            <li>• Cookies tracking your behavior</li>
            <li>• Websites you visit</li>
            <li>• Your device information</li>
            <li>• Time you spend on apps</li>
          </ul>
        </Card>
      </div>

      {/* Why Should You Care */}
      <div className="bg-secondary-dark/60 backdrop-blur-lg border-l-4 border-accent-cyan p-8 rounded-2xl mb-8 shadow-xl">
        <h3 className="text-accent-cyan text-2xl font-bold mb-4">Why Should You Care?</h3>
        <ul className="space-y-3 text-gray-300">
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span>It shapes how people see you online and in real life</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span>Employers often check your social media before hiring</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span>Your data can be sold to advertisers and companies</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span>Once online, it's very hard to completely remove</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span>It can affect your safety and privacy</span>
          </li>
        </ul>
      </div>

      {/* Warning Box */}
      <div className="bg-gradient-to-r from-accent-pink/10 to-accent-purple/10 border-l-4 border-accent-pink p-8 rounded-2xl">
        <h3 className="text-accent-pink text-2xl font-bold mb-4">⚠️ Important to Remember</h3>
        <p className="text-gray-200 text-lg leading-relaxed">
          <strong className="text-accent-cyan">The Internet Never Forgets!</strong> Even if you delete a post or photo, someone might have already saved it, shared it, or it might still exist on backup servers. Always think before you post!
        </p>
      </div>
    </div>
  )
}
