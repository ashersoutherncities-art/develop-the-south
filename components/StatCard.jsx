export default function StatCard({ number, label, suffix = '' }) {
  return (
    <div className="text-center">
      <div className="font-serif text-5xl md:text-6xl text-gold font-bold mb-2">
        {number}<span className="text-3xl">{suffix}</span>
      </div>
      <div className="font-sans text-xs font-semibold tracking-widest uppercase text-gray-400">
        {label}
      </div>
    </div>
  )
}
