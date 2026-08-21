export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 bg-site-surface border-b border-gray-800">
      <div className="text-xl font-bold font-display text-site-text">Portfolio</div>
      <div className="flex gap-6 font-medium">
        <a href="#hero" className="hover:text-site-secondary transition-colors">Home</a>
        <a href="#projects" className="hover:text-site-secondary transition-colors">Projects</a>
        <a href="#skills" className="hover:text-site-secondary transition-colors">Skills</a>
        <a href="#about" className="hover:text-site-secondary transition-colors">About</a>
        <a href="#contact" className="hover:text-site-secondary transition-colors">Contact</a>
      </div>
    </nav>
  )
}