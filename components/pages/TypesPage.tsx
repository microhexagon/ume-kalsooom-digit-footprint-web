import Card from '../Card'

export default function TypesPage() {
  return (
    <div className="container mx-auto px-4 py-16 relative z-10 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="font-orbitron text-5xl font-black text-gradient mb-4">
          Types of Digital Footprints
        </h2>
        <p className="text-xl text-gray-400">Different ways you leave digital traces</p>
      </div>

      {/* Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card icon="📱" title="Social Media Footprint">
          <p className="font-semibold mb-3">What you share on social platforms:</p>
          <ul className="space-y-1 text-sm">
            <li>• Facebook, Instagram, Twitter posts</li>
            <li>• Likes, comments, and shares</li>
            <li>• Profile information</li>
            <li>• Photos and videos</li>
            <li>• Friends list and connections</li>
          </ul>
        </Card>

        <Card icon="🌐" title="Browsing Footprint">
          <p className="font-semibold mb-3">Your web surfing activity:</p>
          <ul className="space-y-1 text-sm">
            <li>• Websites you visit</li>
            <li>• Search history on Google, Bing, etc.</li>
            <li>• Cookies stored on your device</li>
            <li>• Files you download</li>
            <li>• Time spent online</li>
          </ul>
        </Card>

        <Card icon="🛒" title="Shopping Footprint">
          <p className="font-semibold mb-3">Your online purchases and transactions:</p>
          <ul className="space-y-1 text-sm">
            <li>• Online shopping history</li>
            <li>• Bank and credit card transactions</li>
            <li>• Payment app usage</li>
            <li>• Subscription services</li>
            <li>• Product preferences</li>
          </ul>
        </Card>

        <Card icon="📍" title="Location Footprint">
          <p className="font-semibold mb-3">Where you go and check-in:</p>
          <ul className="space-y-1 text-sm">
            <li>• GPS location data</li>
            <li>• Check-ins at places</li>
            <li>• Maps and navigation usage</li>
            <li>• Geotags in photos</li>
            <li>• Travel records</li>
          </ul>
        </Card>

        <Card icon="💼" title="Professional Footprint">
          <p className="font-semibold mb-3">Your work and career presence:</p>
          <ul className="space-y-1 text-sm">
            <li>• LinkedIn profile</li>
            <li>• Online resume and CV</li>
            <li>• Professional photos</li>
            <li>• Work history shared online</li>
            <li>• Recommendations and endorsements</li>
          </ul>
        </Card>

        <Card icon="📧" title="Communication Footprint">
          <p className="font-semibold mb-3">How you talk to others online:</p>
          <ul className="space-y-1 text-sm">
            <li>• Emails you send and receive</li>
            <li>• WhatsApp, Telegram messages</li>
            <li>• Video calls and recordings</li>
            <li>• Voice calls over internet</li>
            <li>• Forum and blog comments</li>
          </ul>
        </Card>
      </div>

      {/* Info Box */}
      <div className="mt-12 bg-secondary-dark/60 backdrop-blur-lg border-l-4 border-accent-cyan p-8 rounded-2xl shadow-xl">
        <h3 className="text-accent-cyan text-2xl font-bold mb-4">💡 Did You Know?</h3>
        <p className="text-gray-300 text-lg leading-relaxed">
          On average, people create about <span className="text-accent-cyan font-semibold">1.7 MB of data every second!</span> That's like uploading a high-quality photo every single second of every day. All of this contributes to your digital footprint.
        </p>
      </div>
    </div>
  )
}
