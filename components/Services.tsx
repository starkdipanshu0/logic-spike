"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { services } from "@/lib/data";
import { Rocket, Mic, Aperture, Activity } from "lucide-react";

const iconMap = {
    Rocket: Rocket,
    Mic: Mic,
    Aperture: Aperture,
    Activity: Activity,
};

const SpotlightCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
    const divRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!divRef.current) return;

        const rect = divRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const handleFocus = () => {
        setOpacity(1);
    };

    const handleBlur = () => {
        setOpacity(0);
    };

    const handleMouseEnter = () => {
        setOpacity(1);
    };

    const handleMouseLeave = () => {
        setOpacity(0);
    };

    return (
        <div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={`relative overflow-hidden rounded-sm border border-white/10 bg-white/5 p-8 ${className}`}
        >
            <div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
                style={{
                    opacity,
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(0, 255, 148, 0.15), transparent 40%)`,
                }}
            />
            <div className="relative z-10">{children}</div>
        </div>
    );
};

export default function Services() {
    return (
        <section className="py-24 px-4 bg-black">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        <span className="text-primary">System</span> Capabilities
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        Deploying intelligent infrastructure for the next generation of commerce.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => {
                        const Icon = iconMap[service.icon as keyof typeof iconMap];
                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <SpotlightCard className="h-full flex flex-col">
                                    <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-sm bg-white/5 text-primary">
                                        {Icon && <Icon className="h-6 w-6" />}
                                    </div>
                                    <h3 className="mb-3 text-xl font-bold font-mono">{service.title}</h3>
                                    <p className="text-sm text-white/60 leading-relaxed">
                                        {service.description}
                                    </p>
                                    <div className="mt-auto pt-6 flex items-center gap-2 text-xs font-mono text-white/40">
                                        <span>ID: {service.id}</span>
                                        <div className="h-px flex-1 bg-white/10" />
                                    </div>
                                </SpotlightCard>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
