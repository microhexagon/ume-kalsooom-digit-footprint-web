import Card from '../Card'

interface ProtectionPageProps {
  setActivePage: (page: string) => void
}

export default function ProtectionPage({ setActivePage }: ProtectionPageProps) {
  return (
    <div className="container mx-auto px-4 py-16 relative z-10 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="font-orbitron text-5xl font-black text-gradient mb-4">
          How to Protect Your Digital Footprint
        </h2>
        <p className="text-xl text-gray-400">Simple steps to stay safe online</p>
      </div>

      {/* Protection Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        <Card icon="🔐" title="Strong Passwords">
          <p className="font-semibold mb-3">Create secure passwords:</p>
          <ul className="space-y-1 text-sm">
            <li>• Use different passwords for each account</li>
            <li>• Make them at least 12 characters long</li>
            <li>• Mix letters, numbers, and symbols</li>
            <li>• Enable two-factor authentication (2FA)</li>
            <li>• Use a password manager app</li>
          </ul>
        </Card>

        <Card icon="🛡️" title="Privacy Settings">
          <p className="font-semibold mb-3">Control what others see:</p>
          <ul className="space-y-1 text-sm">
            <li>• Check social media privacy settings</li>
            <li>• Turn off location sharing</li>
            <li>• Keep your profiles private</li>
            <li>• Review app permissions regularly</li>
            <li>• Limit who can see your posts</li>
          </ul>
        </Card>

        <Card icon="🤔" title="Think Before Sharing">
          <p className="font-semibold mb-3">Be mindful of what you post:</p>
          <ul className="space-y-1 text-sm">
            <li>• Ask: "Will I regret this later?"</li>
            <li>• Don't share personal details publicly</li>
            <li>• Remove location tags from photos</li>
            <li>• Avoid clicking suspicious links</li>
            <li>• Never share passwords or banking info</li>
          </ul>
        </Card>

        <Card icon="🧹" title="Digital Cleanup">
          <p className="font-semibold mb-3">Regular online maintenance:</p>
          <ul className="space-y-1 text-sm">
            <li>• Review and delete old posts</li>
            <li>• Close unused accounts</li>
            <li>• Clear your browser history</li>
            <li>• Delete cookies regularly</li>
            <li>• Remove old photos and videos</li>
          </ul>
        </Card>

        <Card icon="🌐" title="Safe Browsing">
          <p className="font-semibold mb-3">Browse the internet safely:</p>
          <ul className="space-y-1 text-sm">
            <li>• Use a VPN for privacy</li>
            <li>• Browse in private/incognito mode</li>
            <li>• Install ad blockers</li>
            <li>• Only visit HTTPS websites</li>
            <li>• Be careful on public WiFi</li>
          </ul>
        </Card>

        <Card icon="📚" title="Stay Informed">
          <p className="font-semibold mb-3">Keep learning about online safety:</p>
          <ul className="space-y-1 text-sm">
            <li>• Learn about privacy laws</li>
            <li>• Know how to spot scams</li>
            <li>• Teach children about internet safety</li>
            <li>• Follow cybersecurity news</li>
            <li>• Update your knowledge regularly</li>
          </ul>
        </Card>
      </div>

      {/* Safety Checklist */}
      <div className="bg-gradient-to-r from-accent-cyan/10 to-accent-purple/10 border-l-4 border-accent-cyan p-8 rounded-2xl mb-8">
        <h3 className="text-accent-cyan text-2xl font-bold mb-4">✅ Quick Safety Checklist</h3>
        <ul className="space-y-3 text-gray-300">
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span>Google yourself regularly to see what others can find about you</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span>Set up Google Alerts for your name to monitor mentions</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span>Review your social media friend/follower lists</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span>Untag yourself from unwanted photos</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span>Use privacy tools built into social media platforms</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span>Keep your software and apps updated</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-cyan mr-3">▶</span>
            <span>Read privacy policies before signing up</span>
          </li>
        </ul>
      </div>

      {/* Golden Rule */}
      <div className="bg-gradient-to-r from-accent-cyan/15 to-accent-purple/15 border-l-4 border-accent-cyan p-8 rounded-2xl mb-8">
        <h3 className="text-accent-cyan text-2xl font-bold mb-4">💡 Remember This Golden Rule</h3>
        <p className="text-gray-200 text-xl leading-relaxed text-center">
          <strong className="text-accent-cyan">"If you wouldn't want it on a billboard with your name on it, don't post it online!"</strong>
        </p>
        <p className="text-gray-300 mt-4 text-center">
          Nothing is truly deleted from the internet. Once you share something online, it can exist forever. Always think carefully before clicking "post" or "send".
        </p>
      </div>

      {/* Red Flags */}
      <div className="bg-gradient-to-r from-accent-pink/10 to-accent-purple/10 border-l-4 border-accent-pink p-8 rounded-2xl mb-12">
        <h3 className="text-accent-pink text-2xl font-bold mb-4">🚨 Red Flags - Never Share Online</h3>
        <ul className="space-y-3 text-gray-300">
          <li className="flex items-start">
            <span className="text-accent-pink mr-3">▶</span>
            <span>Your full address or exact location</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-pink mr-3">▶</span>
            <span>Phone numbers or email addresses publicly</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-pink mr-3">▶</span>
            <span>Credit card or banking information</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-pink mr-3">▶</span>
            <span>Passwords or security questions/answers</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-pink mr-3">▶</span>
            <span>Social Security number or ID card details</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-pink mr-3">▶</span>
            <span>Travel plans or when your home is empty</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-pink mr-3">▶</span>
            <span>Photos of tickets, boarding passes, or barcodes</span>
          </li>
        </ul>
      </div>

      {/* Back Button */}
      <div className="text-center">
        <button
          onClick={() => setActivePage('home')}
          className="px-12 py-4 bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold text-lg rounded-full 
                     hover:scale-105 transition-all duration-300 shadow-lg shadow-accent-cyan/30 hover:shadow-accent-cyan/50"
        >
          Back to Home
        </button>
      </div>
    </div>
  )
}
