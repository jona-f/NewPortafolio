import React, { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { ExternalLink } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "Tienda Mardamelia",
        description: "Una tienda online con una sección de admin para cargar productos.",
        tech: ["React", "Tailwind", "MongoDb"],
        link: "https://mardamelia.vercel.app/",
    },
    {
        id: 2,
        title: "Calculador de envíos",
        description: "App para CL Logística especializada en paquetería en Buenos Aires.",
        tech: ["HTML", "CSS", "JavaScript"],
        link: "https://jona-f.github.io/calculadorDeEnvios/",
    },
    {
        id: 3,
        title: "ManiaticShine",
        description: "Landing page para el taller ManiaticShine.",
        tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        link: "https://jona-f.github.io/Maniatic-S/",
    },
    {
        id: 4,
        title: "Proyecto Tienda",
        description: "Ejemplo de tienda web para una pizzería.",
        tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        link: "https://jona-f.github.io/pizzeria/",
    },
    {
        id: 5,
        title: "Appi Clima",
        description: "App conectada con la Weather API.",
        tech: ["JavaScript", "Bootstrap"],
        link: "https://jona-f.github.io/apiClima/",
    },
    {
        id: 6,
        title: "Appi Marvel",
        description: "App conectada con la API de Marvel.",
        tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        link: "https://jona-f.github.io/apiMarvel/",
    },
];

const Projects = () => {
    const particlesInit = useCallback(async (engine) => {
        await loadSlim(engine);
    }, []);

    const particlesOptions = {
        fullScreen: { enable: false },
        background: {
            color: {
                value: "#f9fafb", // color muy claro para que no opaque
            },
        },
        particles: {
            number: {
                value: 60,
                density: {
                    enable: true,
                    area: 800,
                },
            },
            color: {
                value: ["#4F46E5", "#9333EA", "#06B6D4"],
            },
            shape: {
                type: "circle",
            },
            opacity: {
                value: 0.15,
            },
            size: {
                value: 3,
            },
            move: {
                enable: true,
                speed: 1.2,
                direction: "none",
                outModes: "out",
            },
        },
    };

    return (
        <>
            {/* Fondo partículas */}
            <div className="absolute inset-0 -z-10">
                <Particles init={particlesInit} options={particlesOptions} />
            </div>

            {/* Contenido */}
            <div className="relative max-w-6xl mx-auto text-center">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Proyectos</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between border border-gray-100 hover:shadow-2xl transition-all duration-300 group"
                        >
                            <div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors duration-200">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map((t, i) => (
                                        <span
                                            key={i}
                                            className="bg-indigo-50 text-indigo-600 text-xs font-medium px-3 py-1 rounded-full"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-flex items-center justify-center text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg transition-colors duration-300"
                            >
                                Ver Proyecto
                                <ExternalLink className="ml-2 w-4 h-4" />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Projects;
