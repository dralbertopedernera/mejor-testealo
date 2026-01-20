import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function EducacionPage() {
    return (
        <>
            <Header />
            <main className="pt-16">
                {/* Hero */}
                <section className="py-24 bg-slate-900 relative overflow-hidden">
                    <div className="absolute inset-0">
                        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
                    </div>
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="mb-8">
                            <Link href="/#servicios" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Volver a servicios
                            </Link>
                        </div>
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 to-cyan-600 text-white mb-8">
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">Educación</h1>
                        <p className="text-xl text-slate-400 leading-relaxed">Talleres y material informativo sobre consumo responsable. Brindamos conocimiento basado en evidencia científica para que puedas cuidarte mejor.</p>
                    </div>
                </section>

                {/* Content */}
                <section className="py-20 bg-slate-950">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="prose prose-invert prose-lg max-w-none">
                            <h2 className="text-3xl font-bold text-white mb-6">Nuestro enfoque educativo</h2>
                            <p className="text-slate-400 leading-relaxed mb-8">Creemos que la información precisa y sin juicios es la mejor herramienta para el cuidado de la salud. Nuestros programas educativos están diseñados para brindar conocimiento práctico basado en la última evidencia científica.</p>

                            <h2 className="text-3xl font-bold text-white mb-6">Programas disponibles</h2>
                            <div className="space-y-6 mb-12">
                                {[
                                    { title: "Talleres presenciales", desc: "Encuentros interactivos donde abordamos temas de reducción de daños, efectos de sustancias y estrategias de cuidado.", icon: "🎯" },
                                    { title: "Capacitaciones para organizaciones", desc: "Formación para equipos de salud, operadores sociales y organizaciones que trabajan con poblaciones en situación de vulnerabilidad.", icon: "🏢" },
                                    { title: "Material descargable", desc: "Guías, infografías y recursos educativos disponibles de forma gratuita para la comunidad.", icon: "📚" },
                                    { title: "Charlas informativas", desc: "Presentaciones en eventos, festivales y espacios culturales sobre consumo responsable.", icon: "🎤" },
                                ].map((item, i) => (
                                    <div key={i} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 flex gap-4">
                                        <span className="text-3xl">{item.icon}</span>
                                        <div>
                                            <h3 className="text-lg font-semibold text-cyan-400 mb-2">{item.title}</h3>
                                            <p className="text-slate-400">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <h2 className="text-3xl font-bold text-white mb-6">Temas que abordamos</h2>
                            <div className="grid md:grid-cols-2 gap-4 mb-12">
                                {[
                                    "Farmacología básica de sustancias",
                                    "Interacciones y combinaciones riesgosas",
                                    "Primeros auxilios en emergencias",
                                    "Hidratación y cuidado del cuerpo",
                                    "Salud mental y consumo",
                                    "Sexo más seguro y consumo",
                                    "Señales de alerta y cuándo buscar ayuda",
                                    "Recursos de salud disponibles",
                                ].map((topic, i) => (
                                    <div key={i} className="flex items-center gap-3 bg-slate-800/30 rounded-lg p-4">
                                        <svg className="w-5 h-5 text-cyan-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span className="text-slate-300">{topic}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 border border-cyan-500/20 rounded-2xl p-8 text-center">
                                <h3 className="text-2xl font-bold text-white mb-4">¿Querés solicitar un taller?</h3>
                                <p className="text-slate-400 mb-6">Escribinos para coordinar una capacitación o charla en tu organización o evento.</p>
                                <Link href="/#contacto" className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-900 px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-cyan-500/30 transition-all">
                                    Solicitar taller
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
