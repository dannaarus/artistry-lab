export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-space aurora-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold gradient-text">ARTISTRY LAB</h1>
          <p className="text-white/50 mt-2 text-sm">The Operating System for Artist Development</p>
        </div>
        {children}
      </div>
    </div>
  )
}
