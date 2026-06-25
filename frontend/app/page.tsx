export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-8">
      <header className="text-center py-10">
        <h1 className="text-5xl font-extrabold tracking-tighter">İNK ART STUDIO</h1>
        <p className="mt-4 text-neutral-400">Profesyonel Dövme Portfolyosu</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Buraya dosyalarının ismini yazmalısın */}
        <div className="bg-neutral-900 p-2 rounded-2xl overflow-hidden hover:scale-105 transition-transform">
          <img src="/dovme1.jpg" alt="Dövme çalışması" className="rounded-xl w-full h-80 object-cover" />
        </div>
      </section>
      
      <footer className="text-center py-20 text-neutral-600">
        <p>© 2026 İnk Art Studio</p>
      </footer>
    </main>
  );
}