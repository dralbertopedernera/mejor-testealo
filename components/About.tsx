"use client";

import { useEffect, useRef, useState } from "react";

export default function About() {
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

    const points = [
        {
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                    />
                </svg>
            ),
            text: "Reconoce que el consumo de sustancias es una realidad social",
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                    />
                </svg>
            ),
            text: "Prioriza la salud y el bienestar de las personas",
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                    />
                </svg>
            ),
            text: "Ofrece información y herramientas sin juicios morales",
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                    />
                </svg>
            ),
            text: "Está respaldada por evidencia científica internacional",
        },
    ];

    return (
        <section
            ref={sectionRef}
            id="info"
            className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden"
        >
            {/* Background */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column - Visual */}
                    <div
                        className={`relative order-2 lg:order-1 transition-all duration-1000 ${isVisible
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 -translate-x-8"
                            }`}
                    >
                        <div className="relative">
                            {/* Main Card */}
                            <div className="bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/50 rounded-3xl p-8 backdrop-blur-sm">
                                <div className="flex items-start gap-4 mb-6">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center flex-shrink-0">
                                        <svg
                                            className="w-7 h-7 text-slate-900"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold text-lg">
                                            Estrategia de Salud Pública
                                        </h3>
                                        <p className="text-slate-400 text-sm mt-1">
                                            Reconocida por la OMS y la OPS
                                        </p>
                                    </div>
                                </div>

                                {/* Quote */}
                                <blockquote className="border-l-4 border-emerald-500 pl-4 py-2">
                                    <p className="text-slate-300 italic leading-relaxed">
                                        &ldquo;La reducción de daños es un enfoque que busca minimizar
                                        los riesgos asociados al consumo de sustancias sin exigir
                                        la abstinencia como condición previa.&rdquo;
                                    </p>
                                </blockquote>

                                {/* Visual Stats */}
                                <div className="grid grid-cols-2 gap-4 mt-6">
                                    <div className="bg-slate-900/50 rounded-xl p-4 text-center">
                                        <div className="text-2xl font-bold text-emerald-400">40+</div>
                                        <div className="text-sm text-slate-500">Años de evidencia</div>
                                    </div>
                                    <div className="bg-slate-900/50 rounded-xl p-4 text-center">
                                        <div className="text-2xl font-bold text-cyan-400">90+</div>
                                        <div className="text-sm text-slate-500">Países implementan</div>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute -z-10 -top-4 -right-4 w-full h-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-3xl blur-sm" />
                        </div>
                    </div>

                    {/* Right Column - Content */}
                    <div
                        className={`order-1 lg:order-2 transition-all duration-1000 delay-300 ${isVisible
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 translate-x-8"
                            }`}
                    >
                        <span className="inline-block text-emerald-400 font-semibold text-sm uppercase tracking-wider mb-4">
                            Información Importante
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                            ¿Qué es la Reducción de Daños?
                        </h2>
                        <p className="text-slate-400 text-lg leading-relaxed mb-8">
                            Es una estrategia de salud pública basada en evidencia científica
                            que busca minimizar los riesgos y consecuencias negativas
                            asociados al consumo de sustancias, priorizando la salud y los
                            derechos de las personas.
                        </p>

                        {/* Key Points */}
                        <div className="space-y-4">
                            {points.map((point, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3 group"
                                    style={{ transitionDelay: `${400 + index * 100}ms` }}
                                >
                                    <span className="text-emerald-400 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                        {point.icon}
                                    </span>
                                    <span className="text-slate-300">{point.text}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="mt-10">
                            <a
                                href="#contacto"
                                className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-emerald-500/50 text-white px-6 py-3 rounded-full font-medium transition-all duration-300"
                            >
                                Quiero saber más
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                                    />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
