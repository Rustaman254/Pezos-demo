export function FooterBanner() {
  return (
    <div className="bg-felix-dark py-12 border-b border-white/10 rounded-t-3xl overflow-hidden">
      <div className="flex items-center gap-8 animate-scroll whitespace-nowrap mb-8">
        {[1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4].map((i, index) => (
          <div key={`row1-${index}`} className="flex items-center gap-4">
            <span className="text-4xl md:text-7xl font-black text-white tracking-tighter" style={{ fontFamily: 'Plain, Impact, sans-serif' }}>
              Together We Succeed
            </span>
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-4 border-felix-green bg-slate-800 shrink-0">
              <img
                src={`/smiling-black-${i % 2 === 0 ? "man" : "woman"}${i % 3 === 0 ? "-portrait.jpg" : ".png"}`}
                className="w-full h-full object-cover"
                alt="Community member"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-8 animate-scroll-reverse whitespace-nowrap">
        {[1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4].map((i, index) => (
          <div key={`row2-${index}`} className="flex items-center gap-4">
            <span className="text-4xl md:text-7xl font-black text-white tracking-tighter" style={{ fontFamily: 'Plain, Impact, sans-serif' }}>
              Together We Succeed
            </span>
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-4 border-felix-green bg-slate-800 shrink-0">
              <img
                src={`/smiling-black-${i % 2 === 0 ? "man" : "woman"}${i % 3 === 0 ? "-portrait.jpg" : ".png"}`}
                className="w-full h-full object-cover"
                alt="Community member"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
