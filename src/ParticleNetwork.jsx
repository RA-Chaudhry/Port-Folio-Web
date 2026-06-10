import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadFull } from "tsparticles";

const ParticleNetwork = () => {
    const [init, setInit] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        // Check if device is mobile
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        // Skip particle initialization on mobile for better performance
        if (isMobile) {
            return;
        }

        initParticlesEngine(async (engine) => {
            // Load the full version which contains the 'links' and 'triangles' features
            await loadFull(engine);
        }).then(() => {
            setInit(true);
        });
    }, [isMobile]);

    // Don't render particles on mobile devices
    if (!init || isMobile) return <></>;

    return (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", zIndex: -2, pointerEvents: "none" }}>
            <Particles
                id="tsparticles"
                options={{
                    background: {
                        color: {
                            value: "transparent",
                        },
                    },
                    fpsLimit: 60,
                    interactivity: {
                        events: {
                            onHover: {
                                enable: true,
                                mode: "grab",
                            },
                            resize: true,
                        },
                        modes: {
                            grab: {
                                distance: 200,
                                links: {
                                    opacity: 0.6,
                                    color: "#3b82f6" // Reacts with a blue glow
                                }
                            }
                        },
                    },
                    particles: {
                        color: {
                            value: "#2563eb", // Deep blue nodes
                        },
                        links: {
                            color: "#3b82f6", // Blue connecting lines
                            distance: 200,    // Longer distance to form larger polygons
                            enable: true,
                            opacity: 0.4,
                            width: 1.5,
                            triangles: {
                                enable: true,
                                color: "#1d4ed8", // Deep blue fill
                                opacity: 0.05     // Faint opacity for the futuristic polygonal look
                            }
                        },
                        move: {
                            direction: "none",
                            enable: true,
                            outModes: {
                                default: "out", // Floating out of screen smoothly
                            },
                            random: false,
                            speed: 0.8, // Very smooth and slow movement
                            straight: false,
                        },
                        number: {
                            density: {
                                enable: true,
                                area: 1000,
                            },
                            value: 40, // Fewer nodes for wider network
                        },
                        opacity: {
                            value: 0.5,
                        },
                        shape: {
                            type: "circle",
                        },
                        size: {
                            value: { min: 1, max: 2 }, // Nodes are very small, focus is on the lines
                        },
                    },
                    detectRetina: true,
                }}
            />
        </div>
    );
};

export default ParticleNetwork;
