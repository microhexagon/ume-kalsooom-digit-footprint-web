interface CardProps {
  icon: string
  title: string
  children: React.ReactNode
  className?: string
}

export default function Card({ icon, title, children, className = '' }: CardProps) {
  return (
    <div className={`
      relative bg-secondary-dark/60 backdrop-blur-lg border border-accent-cyan/20 rounded-2xl p-8 
      transition-all duration-400 hover:-translate-y-3 hover:border-accent-cyan hover:shadow-2xl hover:shadow-accent-cyan/20
      overflow-hidden group
      ${className}
    `}>
      {/* Shine effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-accent-cyan/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
      
      {/* Content */}
      <div className="relative z-10">
        <div className="text-5xl mb-6 inline-block animate-bounce-slow">
          {icon}
        </div>
        <h3 className="font-orbitron text-2xl text-accent-cyan mb-4 font-bold">
          {title}
        </h3>
        <div className="text-gray-400 leading-relaxed text-base">
          {children}
        </div>
      </div>
    </div>
  )
}
