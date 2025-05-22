import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa";
import { SiTailwindcss, SiMysql, SiMongodb } from "react-icons/si";

const technologies = [
    { name: "HTML5", icon: <FaHtml5 className="text-orange-600" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-blue-600" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
    { name: "React", icon: <FaReact className="text-cyan-400" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-sky-400" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
    { name: "MySQL", icon: <SiMysql className="text-blue-800" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-700" /> },
];

const TechGrid = () => {
    return (
        <>
            <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">
                Tecnologías que uso
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
                {technologies.map((tech, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center justify-center p-6 bg-white/80 rounded-2xl shadow hover:scale-105 transition-transform duration-300"
                    >
                        <div className="text-5xl mb-3">{tech.icon}</div>
                        <span className="text-lg font-medium">{tech.name}</span>
                    </div>
                ))}
            </div>
        </>
    );
};

export default TechGrid;
