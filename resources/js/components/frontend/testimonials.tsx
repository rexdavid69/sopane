import React from 'react';



export default function Testimonials() {
  return (


   <section className="section-light">
                <div className="container-standard py-24">

                    <div className="text-center mb-16">
                        <h2 className="mb-4">Deployment Case Studies</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Real-world implementations across maritime, industrial, and remote field operations.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">

                        {[
                            "Offshore Platform Deployment",
                            "Remote Mining Operation",
                            "Emergency Field Unit Network",
                        ].map((caseStudy) => (
                            <div key={caseStudy} className="card">
                                <h3 className="mb-3 text-lg">{caseStudy}</h3>
                                <p className="text-muted-foreground text-sm">
                                    Delivered secure, resilient connectivity under demanding environmental conditions.
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            
  );
}
