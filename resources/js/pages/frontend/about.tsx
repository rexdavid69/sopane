import { Satellite, Globe, Shield } from 'lucide-react';
import React from 'react';
import CountUp from 'react-countup';
import PartnerMarquee from '@/components/frontend/trustedpartners';
import PublicLayout from '@/layouts/frontend/publiclayout';

const features = [
    {
        icon: Satellite,
        title: 'Global Connectivity',
        description:
            'Reliable satellite communication solutions connecting vessels and offshore operations anywhere in the world.',
    },
    {
        icon: Globe,
        title: 'Leading Technology',
        description:
            'Partnerships with global maritime technology providers including Inmarsat, Iridium, Starlink and more.',
    },
    {
        icon: Shield,
        title: 'Expert Support',
        description:
            'Certified SATCOM engineers providing installation, commissioning and 24/7 technical support.',
    },
];

const services = [
    {
        title: 'Satellite Communications',
        description:
            'Inmarsat, Iridium, VSAT and Thuraya solutions enabling seamless maritime connectivity.',
    },
    {
        title: 'Starlink Connectivity',
        description:
            'Enterprise-grade Starlink satellite internet providing high-speed communication at sea.',
    },
    {
        title: 'Cybersecurity',
        description:
            'Advanced protection for onboard communication networks and operational systems.',
    },
    {
        title: 'Technical Support',
        description:
            'Installation, configuration and ongoing support from certified SATCOM engineers.',
    },
];

const About: React.FC = () => {
    return (
        <PublicLayout>
            {/* COMPANY STORY */}
            <section className="relative mx-auto overflow-hidden pb-10
            bg-linear-to-r from-blue-200 via-sky-blue-100 to-transparent px-6 py-28 pt-7 text-center 
            dark:bg-linear-to-r dark:from-blue-400 dark:via-sky-blue-300 dark:to-transparent">
                <h2 className="mb-8 text-4xl font-bold text-gray-900 dark:text-white">
                    About Sopane Global
                </h2>

                <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-700 dark:text-white">
                    Sopane Global Nigeria Ltd is a trusted provider of
                    integrated satellite communication solutions for maritime
                    and offshore operations. We partner with world-leading
                    technology manufacturers to deliver reliable connectivity,
                    navigation systems, and secure communication infrastructure
                    for vessels operating across global waters.
                </p>
            </section>

            {/* Divider */}
            <div className="mx-auto h-px w-full max-w-6xl bg-linear-to-r from-transparent via-gray-300 to-transparent dark:via-gray-700"></div>

            {/* MISSION */}
            <section className="mx-auto max-w-7xl px-6 py-28 pt-7">
                <div className="grid items-center gap-20 md:grid-cols-2">
                    <div>
                        <p className="mb-4 text-sm font-semibold tracking-widest text-teal-500 uppercase">
                            Our Mission
                        </p>

                        <h2 className="mb-6 text-4xl font-bold text-gray-900 dark:text-white">
                            Connecting vessels anywhere in the world
                        </h2>

                        <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                            Our mission is to deliver reliable satellite
                            communication technology that keeps vessels,
                            offshore installations and remote operations
                            connected, secure and operational anywhere on earth.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-3xl">
                        <img
                            src="/images/ship.jpg"
                            alt="Maritime vessel"
                            className="h-105 w-full object-cover shadow-xl transition duration-700 hover:scale-110"
                        />
                    </div>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="bg-linear-to-b from-white to-gray-50 px-6 py-28 pt-7 dark:from-gray-900 dark:to-gray-800">
                <div className="mx-auto max-w-6xl text-center">
                    <h2 className="mb-16 text-4xl font-bold text-gray-900 dark:text-white">
                        Why Companies Trust Sopane Global
                    </h2>

                    <div className="grid gap-12 md:grid-cols-3">
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <div key={feature.title}>
                                    <Icon className="mx-auto mb-6 h-10 w-10 text-teal-500" />

                                    <h3 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                                        {feature.title}
                                    </h3>

                                    <p className="text-gray-600 dark:text-gray-300">
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* SERVICES */}
            <section className="bg-linear-to-b from-gray-50 to-white px-6 py-28 pt-7 pb-10 dark:from-gray-900 dark:to-gray-800">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-16 text-center">
                        <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
                            What We Do
                        </h2>

                        <p className="mx-auto max-w-3xl text-lg text-gray-600 dark:text-gray-300">
                            We design and deploy integrated satellite
                            communication solutions that ensure uninterrupted
                            operations for maritime and offshore industries.
                        </p>
                    </div>

                    <div className="grid gap-10 md:grid-cols-2">
                        {services.map((service) => (
                            <div
                                key={service.title}
                                className="border-b border-gray-200 pb-8 dark:border-gray-700"
                            >
                                <h3 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                                    {service.title}
                                </h3>

                                <p className="text-gray-600 dark:text-gray-300">
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TRACKING SOLUTIONS */}
            <section className="bg-gray-50 px-6 py-28 pt-7 dark:bg-gray-900">
                <div className="mx-auto grid max-w-7xl items-center gap-20 md:grid-cols-2">
                    <div>
                        <h2 className="mb-6 text-4xl font-bold text-gray-900 dark:text-white">
                            Maritime Tracking Solutions
                        </h2>

                        <p className="mb-6 text-gray-700 dark:text-gray-300">
                            Sopane Global partners with Pole Star to deliver
                            advanced vessel tracking and maritime compliance
                            solutions including SSAS management, LRIT
                            conformance testing and global ship monitoring.
                        </p>

                        <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                            <li>• Ship Tracking</li>
                            <li>• SSAS Management</li>
                            <li>• Risk Insight</li>
                            <li>• LRIT Conformance Testing</li>
                            <li>• PurpleTRAC & SkyWave</li>
                            <li>• Sirius One Platform</li>
                        </ul>
                    </div>

                    <img
                        src="/images/tracking-system.jpg"
                        alt="Ship tracking dashboard"
                        className="h-105 w-full rounded-3xl object-cover shadow-xl"
                    />
                </div>
            </section>

            {/* STATS */}
            <section className="px-6 py-28">
                <div className="mx-auto grid max-w-6xl gap-10 text-center md:grid-cols-4">
                    <div>
                        <h3 className="text-4xl font-bold text-teal-500">
                            <CountUp end={15} duration={2} />+
                        </h3>
                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                            Technology Partners
                        </p>
                    </div>

                    <div>
                        <h3 className="text-4xl font-bold text-teal-500">
                            <CountUp end={50} duration={2} />+
                        </h3>
                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                            Marine Products
                        </p>
                    </div>

                    <div>
                        <h3 className="text-4xl font-bold text-teal-500">
                            <CountUp end={100} duration={2} />+
                        </h3>
                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                            Maritime Clients
                        </p>
                    </div>

                    <div>
                        <h3 className="text-4xl font-bold text-teal-500">
                            24/7
                        </h3>
                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                            Technical Support
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-6   bg-linear-to-r from-blue-200 via-sky-blue-100 to-transparent py-28 pt-7 text-center 
            dark:bg-linear-to-r dark:from-blue-400 dark:via-sky-blue-300 dark:to-transparent">
                <div className="mx-auto max-w-4xl ">
                    <h2 className="mb-6 text-5xl font-bold text-gray-900 dark:text-white">
                        Ready to Equip Your Vessel?
                    </h2>

                    <p className="mb-10 text-xl text-gray-600 dark:text-gray-300">
                        Discover advanced satellite communication and maritime
                        technology built for reliability at sea.
                    </p>

                    <a
                        href="/products"
                        className="rounded-full bg-teal-500 px-10 py-4 text-lg font-semibold text-white shadow-lg shadow-teal-500/30 transition hover:scale-105 hover:bg-teal-600"
                    >
                        Explore Products
                    </a>
                </div>
            </section>

            {/* PARTNERS */}
            <PartnerMarquee />
        </PublicLayout>
    );
};

export default About;
