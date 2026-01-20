import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TesteoPage() {
    return (
        <>
            <Header />
            <main className="pt-16">
                {/* Hero */}
                <section className="py-24 bg-slate-900 relative overflow-hidden">
                    <div className="absolute inset-0">
                        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
                    </div>
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="mb-8">
                            <Link href="/#servicios" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Volver a servicios
                            </Link>
                        </div>
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-white mb-8">
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">Testeo Accesible</h1>
                        <p className="text-xl text-slate-400 leading-relaxed">Provisión de reactivos de alta calidad para el análisis de sustancias. Resultados rápidos y precisos que te permiten tomar decisiones informadas sobre tu salud.</p>
                    </div>
                </section>

                {/* Content */}
                <section className="py-20 bg-slate-950">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="prose prose-invert prose-lg max-w-none">
                            <h2 className="text-3xl font-bold text-white mb-6">¿Qué es el testeo de sustancias?</h2>
                            <p className="text-slate-400 leading-relaxed mb-8">El testeo de sustancias es una herramienta fundamental de reducción de daños que permite a las personas conocer la composición de lo que van a consumir. A través de reactivos colorimétricos y otras técnicas, podemos identificar la presencia de ciertas sustancias y detectar posibles adulterantes peligrosos.</p>

                            <h2 className="text-3xl font-bold text-white mb-6">Nuestros servicios de testeo</h2>
                            <div className="grid md:grid-cols-2 gap-6 mb-12">
                                {[
                                    { title: "Reactivos colorimétricos", desc: "Kits de testeo que permiten identificar familias de sustancias mediante reacciones de color." },
                                    { title: "Asesoramiento personalizado", desc: "Orientación sobre cómo interpretar los resultados y tomar decisiones informadas." },
                                    { title: "Puntos de testeo", desc: "Espacios seguros donde podés acercarte a testear de forma anónima y confidencial." },
                                    { title: "Material educativo", desc: "Guías y recursos para entender mejor el proceso de testeo." },
                                ].map((item, i) => (
                                    <div key={i} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                                        <h3 className="text-lg font-semibold text-emerald-400 mb-2">{item.title}</h3>
                                        <p className="text-slate-400 text-sm">{item.desc}</p>
                                    </div>
                                ))}
                            </div>

                            <h2 className="text-3xl font-bold text-white mb-6">¿Por qué es importante?</h2>
                            <ul className="space-y-4 mb-12">
                                {[
                                    "Reduce el riesgo de sobredosis accidentales",
                                    "Detecta adulterantes peligrosos como fentanilo",
                                    "Permite tomar decisiones más informadas",
                                    "Conecta a las personas con servicios de salud",
                                    "Es confidencial y libre de juicios",
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-300">
                                        <svg className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <div className="bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-2xl p-8 text-center">
                                <h3 className="text-2xl font-bold text-white mb-4">¿Querés acceder al servicio de testeo?</h3>
                                <p className="text-slate-400 mb-6">Contactanos para conocer los próximos puntos de testeo o solicitar información sobre reactivos.</p>
                                <Link href="/#contacto" className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-900 px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-emerald-500/30 transition-all">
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
