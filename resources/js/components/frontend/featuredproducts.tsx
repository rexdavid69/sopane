import React from 'react';



export default function FeaturedProducts() {
  return (
     <section className="section-light">
                <div className="container-standard py-24">

                    <div className="text-center mb-16">
                        <h2 className="mb-4">Solutions by Sector</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Purpose-built connectivity systems designed for mission-critical environments.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">

                        {[
                            "Maritime Operations",
                            "Remote Industrial Sites",
                            "Enterprise Networking",
                            "Government & Defense",
                            "Emergency Response",
                            "Rural Connectivity",
                        ].map((item) => (
                            <div key={item} className="card">
                                <h3 className="mb-3 text-lg">{item}</h3>
                                <p className="text-muted-foreground text-sm">
                                    Engineered systems designed for high-reliability performance in demanding environments.
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>
  );
}
