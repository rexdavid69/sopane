import { Satellite, Server, Globe, ShieldCheck } from 'lucide-react';
import ScrollFade from './scrollfade';

const systems = [
  {
    icon: Satellite,
    title: 'Maritime Connectivity',
    description:
      'High-speed satellite communication systems optimized for vessels and offshore platforms.',
    gradient: 'bg-gradient-to-tr from-primary to-secondary',
  },
  {
    icon: Server,
    title: 'Industrial Networking',
    description:
      'Robust networking solutions for remote mining, energy, and industrial sites.',
    gradient: 'bg-gradient-to-tr from-secondary to-primary',
  },
  {
    icon: Globe,
    title: 'Global Enterprise',
    description:
      'Enterprise-grade solutions connecting offices, data centers, and field operations worldwide.',
    gradient: 'bg-gradient-to-tr from-primary/80 via-secondary/60 to-primary/50',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Compliant',
    description:
      'Encrypted, resilient communication systems meeting strict regulatory standards.',
    gradient: 'bg-gradient-to-tr from-secondary/80 via-primary/60 to-secondary/50',
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-parchment dark:bg-background">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold mb-4 text-foreground dark:text-foreground">
          Sopane Solutions
        </h2>
        <p className="text-muted-foreground dark:text-muted-foreground text-lg mb-16 max-w-3xl mx-auto">
          Purpose-built systems delivering connectivity, security, and control for mission-critical operations.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {systems.map((system, idx) => {
            const Icon = system.icon;
            return (
              <ScrollFade key={idx}>
                <div className="flex flex-col h-full items-center p-6 rounded-3xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 bg-background dark:bg-background/80">
                  {/* Icon */}
                  <div
                    className={`w-20 h-20 mb-4 flex items-center justify-center rounded-full text-white ${system.gradient}`}
                  >
                    <Icon className="w-10 h-10" />
                  </div>

                  {/* Title + Description container */}
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-xl font-semibold mb-2 text-foreground dark:text-foreground">
                      {system.title}
                    </h3>
                    <p className="text-sm text-muted-foreground dark:text-muted-foreground flex-1">
                      {system.description}
                    </p>
                  </div>
                </div>
              </ScrollFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}