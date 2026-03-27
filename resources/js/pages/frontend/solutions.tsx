import { Link } from '@inertiajs/react';
import { Satellite, Globe, Shield, Activity } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import PartnerMarquee from '@/components/frontend/trustedpartners';
import PublicLayout from '@/layouts/frontend/publiclayout';

interface Manufacturer {
    id: number;
    name: string;
    logo: string;
}

const solutions = [
    {
        icon: <Satellite className="h-8 w-8 text-teal-500" />,
        title: 'Tracking & Compliance',
        description:
            'Pole Star solutions: Ship Tracking, SSAS Management, LRIT Conformance, PurpleTRAC, SkyWave, IDP-690, DSAS Mk2, Sirius One.',
    },
    {
        icon: <Globe className="h-8 w-8 text-teal-500" />,
        title: 'Starlink Connectivity',
        description:
            'High-speed Starlink internet for vessels, optimized crew network access, and reliable offshore connectivity.',
    },
    {
        icon: <Shield className="h-8 w-8 text-teal-500" />,
        title: 'Cybersecurity Solutions',
        description:
            'Advanced onboard cybersecurity protecting communications, data, and operational integrity.',
    },
    {
        icon: <Activity className="h-8 w-8 text-teal-500" />,
        title: 'Shipulse Monitoring',
        description:
            'Real-time vessel performance: fuel consumption, engine monitoring, alerts, dashboards, and cloud/onboard portal.',
    },
];

const Solutions: React.FC = () => {
    const [, setManufacturers] = useState<Manufacturer[]>([]);

    // Fetch up to 6 manufacturers
    useEffect(() => {
        fetch('/api/featured-manufacturers')
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) {
                    setManufacturers(data);
                }
            })
            .catch((err) =>
                console.error('Failed to fetch manufacturers:', err),
            );
    }, []);

    return (
        <PublicLayout>
            {/* Hero Section */}
            <section className="relative bg-linear-to-r from-blue-900 to-teal-600 px-6 py-32 text-center text-white">
                <h1 className="mb-6 text-5xl font-bold md:text-6xl">
                    Sopane Solutions
                </h1>
                <p className="mx-auto mb-8 max-w-3xl text-xl md:text-2xl">
                    Innovative maritime solutions for tracking, connectivity,
                    monitoring, and cybersecurity.
                </p>
                <div className="space-x-4">
                    <Link
                        href="/contact"
                        className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 shadow transition-all hover:shadow-lg"
                    >
                        Contact Sales
                    </Link>
                    <Link
                        href="/services"
                        className="rounded-lg border border-white px-6 py-3 font-semibold transition-all hover:bg-white hover:text-blue-900"
                    >
                        Explore Services
                    </Link>
                </div>
            </section>

            {/* Solutions Grid */}
            <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 lg:grid-cols-4">
                {solutions.map((solution) => (
                    <div
                        key={solution.title}
                        className="transform rounded-2xl bg-white p-8 shadow-lg transition-all hover:-translate-y-2 dark:bg-gray-800"
                    >
                        <div className="mb-4">{solution.icon}</div>
                        <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                            {solution.title}
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300">
                            {solution.description}
                        </p>
                    </div>
                ))}
            </section>
 <PartnerMarquee />
       

            {/* Call-to-Action */}
            <section className="mx-6 rounded-lg bg-blue-900 px-6 py-20 text-center text-white md:mx-32">
                <h3 className="mb-4 text-3xl font-bold">
                    Ready to Upgrade Your Vessel Operations?
                </h3>
                <p className="mb-6">
                    Contact SOPANE today to explore our full range of maritime
                    solutions and services.
                </p>
                <Link
                    href="/contact"
                    className="rounded-lg bg-white px-8 py-3 font-semibold text-blue-900 shadow transition-all hover:shadow-lg"
                >
                    Get in Touch
                </Link>
            </section>
        </PublicLayout>
    );
};

export default Solutions;
