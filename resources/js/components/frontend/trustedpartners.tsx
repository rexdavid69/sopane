import React, { useEffect, useState } from 'react';

interface Manufacturer {
  id: number;
  logo: string;
}

const PartnerMarquee: React.FC = () => {
  const [manufacturers, setManufacturers] = useState<Manufacturer[]>([]);

  useEffect(() => {
    fetch('/api/featured-manufacturers')
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'success') setManufacturers(data.manufacturers);
      })
      .catch((err) => console.error('Failed to fetch manufacturers:', err));
  }, []);

  if (!manufacturers.length) return null;

  // Duplicate logos for seamless scroll
  const marqueeItems = [...manufacturers, ...manufacturers];

  return (
    <section className="flex flex-col  pt-7 pb-7 items-center justify-center overflow-hidden bg-gray-100 px-6 py-20 dark:bg-gray-800">
      <h2 className="mb-2 text-4xl font-bold text-center text-gray-900 dark:text-white ">
        Our Trusted Partners
      </h2>

      <div
        className="relative w-full overflow-hidden"
        style={{ 
            height: 80,
        }} 
      >
        <div
          className="flex gap-20 pt-5"
          style={{
            display: 'flex',
            width: 'max-content',
            animation: 'marquee 20s linear infinite',
          }}
        >
          {marqueeItems.map((m, idx) => (
            <img
              key={idx}
              src={`/storage/${m.logo}`}
              alt=""
              className="h-15  shrink-0"
            />
          ))}
        </div>
      </div>

      {/* Inline keyframes to guarantee scroll works */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}
      </style>
    </section>
  );
};

export default PartnerMarquee;