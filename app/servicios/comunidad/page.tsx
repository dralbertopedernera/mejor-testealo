import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ComunidadPage() {
    return (
        <>
            <Header />
            <main className="pt-16">
                {/* Hero */}
                <section className="py-24 bg-slate-900 relative overflow-hidden">
                    <div className="absolute inset-0">
                        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl" />
                    </div>
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="mb-8">
                            <Link href="/#servicios" className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Volver a servicios
                            </Link>
                        </div>
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-400 to-violet-600 text-white mb-8">
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">Comunidad</h1>
                        <p className="text-xl text-slate-400 leading-relaxed">Un espacio seguro y libre de estigmas para la consulta. Acompañamiento empático y profesional sin juicios, donde tu bienestar es la prioridad.</p>
                    </div>
                </section>

                {/* Content */}
                <section className="py-20 bg-slate-950">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="prose prose-invert prose-lg max-w-none">
                            <h2 className="text-3xl font-bold text-white mb-6">Un espacio seguro</h2>
                            <p className="text-slate-400 leading-relaxed mb-8">Creemos en construir comunidad desde el respeto y la empatía. Nuestros espacios están diseñados para que cualquier persona pueda acercarse a consultar, compartir experiencias o simplemente encontrar información sin temor a ser juzgada.</p>

                            <h2 className="text-3xl font-bold text-white mb-6">Nuestros principios</h2>
                            <div className="grid md:grid-cols-2 gap-6 mb-12">
                                {[
                                    { title: "Confidencialidad", desc: "Todo lo que compartas con nosotros queda en reserva. Tu privacidad es sagrada.", icon: "🔒" },
                                    { title: "Sin juicios", desc: "No estamos acá para decirte qué hacer. Estamos para acompañarte en tus decisiones.", icon: "💜" },
                                    { title: "Respeto", desc: "Cada persona es única y merece ser tratada con dignidad, sin importar sus decisiones.", icon: "🤝" },
                                    { title: "Accesibilidad", desc: "Nuestros servicios son gratuitos y abiertos para todas las personas.", icon: "🌈" },
                                ].map((item, i) => (
                                    <div key={i} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                                        <span className="text-2xl mb-3 block">{item.icon}</span>
                                        <h3 className="text-lg font-semibold text-violet-400 mb-2">{item.title}</h3>
                                        <p className="text-slate-400 text-sm">{item.desc}</p>
                                    </div>
                                ))}
                            </div>

                            <h2 className="text-3xl font-bold text-white mb-6">¿Cómo participar?</h2>
                            <div className="space-y-4 mb-12">
                                {[
                                    { title: "Consultá de forma anónima", desc: "Podés escribirnos por nuestras redes o email con cualquier duda. No necesitás identificarte." },
                                    { title: "Participá en nuestros eventos", desc: "Organizamos encuentros, charlas y actividades abiertas a la comunidad." },
                                    { title: "Sumate como voluntario/a", desc: "Si querés colaborar con la fundación, siempre estamos buscando personas comprometidas." },
                                    { title: "Compartí tu experiencia", desc: "Tus historias pueden ayudar a otras personas. Si querés, podés compartirlas de forma anónima." },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-4 bg-slate-800/30 rounded-xl p-5">
                                        <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                                            <span className="text-violet-400 font-bold">{i + 1}</span>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                                            <p className="text-slate-400">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-gradient-to-r from-violet-500/10 to-emerald-500/10 border border-violet-500/20 rounded-2xl p-8 text-center">
                                <h3 className="text-2xl font-bold text-white mb-4">¿Querés ser parte?</h3>
                                <p className="text-slate-400 mb-6">Sumate a nuestra comunidad. Estamos para escucharte y acompañarte.</p>
                                <Link href="/#contacto" className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-500 to-emerald-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-violet-500/30 transition-all">
                                    Contactar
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
