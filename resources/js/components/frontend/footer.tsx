import { Link } from '@inertiajs/react';

import React from 'react';


export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
                <div className="container-standard py-12 grid md:grid-cols-4 gap-10 text-sm">

                    <div>
                        <h3 className="font-heading text-base mb-4">
                            Sopane Global
                        </h3>
                        <p className="text-muted-foreground">
                            Supplying satellite and enterprise-grade networking
                            systems for remote, maritime, industrial, and
                            government operations worldwide.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-heading mb-4">Solutions</h4>
                        <ul className="space-y-2 text-muted-foreground">
                            <li><Link href="/solutions/maritime">Maritime</Link></li>
                            <li><Link href="/solutions/remote-sites">Remote Sites</Link></li>
                            <li><Link href="/solutions/enterprise">Enterprise</Link></li>
                            <li><Link href="/solutions/government">Government</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-heading mb-4">Company</h4>
                        <ul className="space-y-2 text-muted-foreground">
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                            <li><Link href="/careers">Careers</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-heading mb-4">Legal</h4>
                        <ul className="space-y-2 text-muted-foreground">
                            <li><Link href="/privacy">Privacy Policy</Link></li>
                            <li><Link href="/terms">Terms of Service</Link></li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-border">
                    <div className="container-standard py-6 text-xs text-muted-foreground flex flex-col md:flex-row justify-between items-center gap-4">
                        <span>
                            © {new Date().getFullYear()} Sopane Global. All rights reserved.
                        </span>
                        <span>
                            Infrastructure-Grade Connectivity Solutions
                        </span>
                    </div>
                </div>
            </footer>
  );
}
