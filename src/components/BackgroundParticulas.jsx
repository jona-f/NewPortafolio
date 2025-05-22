import React from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const BackgroundParticulas = () => {
    const particlesInit = async (main) => {
        await loadFull(main);
    };

    return (
        <Particles
            id="tsparticles"
            className="absolute h-[100%] w-[100%]"
            init={particlesInit}
            
            options={{
                fullScreen: {
                    enable: false,
                    zIndex: -1
                },
                particles: {
                    number: {
                        value: 60,
                        density: {
                            enable: true,
                            value_area: 800,
                        },
                    },
                    
                    shape: { type: "circle" },
                    opacity: { value: 3.5 },
                    size: { value: {min: 1 , max: 5} },
                    move: { enable: true, speed: 1.5 },
                },
                interactivity: {
                    events: {
                        onHover: {
                            enable: true,
                            mode: "repulse",
                        
                        },
                        
                    },
                },
            }}
        />
    );
};

export default BackgroundParticulas;




