"use client";

import { useEffect, useRef, useState } from "react";

export default function Mission() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="mision"
            className="py-24 bg-slate-950 relative overflow-hidden"
        >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-500/5 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column - Content */}
                    <div
                        className={`transition-all duration-1000 ${isVisible
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 -translate-x-8"
                            }`}
                    >
                        <span className="inline-block text-emerald-400 font-semibold text-sm uppercase tracking-wider mb-4">
                            Nuestra Razón de Ser
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                            Misión y Visión
                        </h2>

                        {/* Mission */}
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                Misión
                            </h3>
                            <p className="text-slate-400 leading-relaxed text-lg">
                                Reducir riesgos y salvar vidas a través de la educación y el acceso
                                a herramientas de testeo de sustancias. Creemos que la información
                                precisa y sin juicios es fundamental para la toma de decisiones
                                conscientes sobre la salud.
                            </p>
                        </div>

                        {/* Vision */}
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-cyan-400 mb-3 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                                </svg>
                                Visión
                            </h3>
                            <p className="text-slate-400 leading-relaxed text-lg">
                                Un futuro donde todas las personas tengan acceso a información
                                científica y herramientas para cuidar su salud, sin estigmas
                                ni barreras. Una sociedad que prioriza la reducción de daños
                                como estrategia de salud pública.
                            </p>
                        </div>

                        {/* Values List */}
                        <div className="flex flex-wrap gap-3">
                            {["Ciencia", "Respeto", "Confidencialidad", "Accesibilidad"].map(
                                (value, index) => (
                                    <span
                                        key={index}
                                        className="bg-slate-800/50 border border-slate-700 text-slate-300 px-4 py-2 rounded-full text-sm font-medium"
                                    >
                                        {value}
                                    </span>
                                )
                            )}
                        </div>
                    </div>

                    {/* Right Column - Visual Element */}
                    <div
                        className={`relative transition-all duration-1000 delay-300 ${isVisible
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 translate-x-8"
                            }`}
                    >
                        <div className="relative aspect-square max-w-md mx-auto">
                            {/* Main Circle */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 animate-pulse" />
                            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 animate-pulse delay-500" />
                            <div className="absolute inset-8 rounded-full bg-slate-800 flex items-center justify-center">
                                <div className="text-center p-8">
                                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
                                        <svg
                                            className="w-10 h-10 text-slate-900"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                            />
                                        </svg>
                                    </div>
                                    <p className="text-white font-semibold text-lg mb-2">
                                        Reducción de Daños
                                    </p>
                                    <p className="text-slate-400 text-sm">
                                        Un enfoque humano y científico
                                    </p>
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <div className="absolute -top-4 right-1/4 w-16 h-16 bg-emerald-500/20 rounded-lg rotate-12 animate-float" />
                            <div className="absolute -bottom-4 left-1/4 w-12 h-12 bg-cyan-500/20 rounded-lg -rotate-12 animate-float delay-1000" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
