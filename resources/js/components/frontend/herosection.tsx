import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import React, { useEffect, useState } from 'react';

interface Product {
  id: number;
  name: string;
  image: string;
}

export default function HeroSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);

  // Fetch products
  useEffect(() => {
    fetch('/api/hero-products')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
          setIndex(0);
        }
      })
      .catch((err) => console.error('Failed to fetch hero products:', err));
  }, []);

  // Slider interval
  useEffect(() => {
    if (!products.length) return;

    const interval = setInterval(() => {
      setPrevIndex(index);
      setIndex((prev) => (prev + 1) % products.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [products, index]);

  return (
    <section className="relative overflow-hidden bg-linear-to-r from-blue-200 via-sky-blue-100 to-transparent">
      <div className="container-standard grid items-center gap-16 py-28 md:grid-cols-2">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="mb-4 text-sm tracking-widest text-muted-foreground uppercase">
            Global Distribution • Enterprise Hardware
          </p>

          <h1 className="mb-6 text-4xl font-extrabold leading-tight md:text-5xl">
            Infrastructure-Grade Connectivity Systems
          </h1>

          <p className="mb-8 max-w-xl text-lg text-muted-foreground">
            Sopane supplies certified satellite and enterprise networking
            systems to maritime operators, remote industrial sites, government
            agencies, and field deployments worldwide.
          </p>

          <div className="flex gap-4">
            <Link href="/solutions" className="btn-primary">
              Explore Solutions
            </Link>

            <Link href="/contact" className="btn-outline">
              Request a Quote
            </Link>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <div className="relative flex h-105 w-full items-center justify-center">
          {/* Background glow */}
          <div className="absolute h-82 w-72 rounded-full bg-primary/10 blur-3xl"></div>

          {/* Previous image */}
          {prevIndex !== null && products[prevIndex] && (
            <motion.img
              key={`prev-${products[prevIndex].id}`}
              src={`/storage/${products[prevIndex].image}`}
              alt={products[prevIndex].name}
              className="absolute max-h-full w-auto rounded-xl object-contain drop-shadow-[0_40px_30px_rgba(0,0,0,0.35)] z-0"
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1 }}
            />
          )}

          {/* Current image */}
          {products[index] && (
            <motion.img
              key={products[index].id}
              src={`/storage/${products[index].image}`}
              alt={products[index].name}
              className="absolute max-h-full w-auto rounded-xl object-contain drop-shadow-[0_40px_30px_rgba(0,0,0,0.35)] z-10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            />
          )}

          {/* Product label */}
{products[index] && (
  <motion.div
    key={products[index].id + "-label"}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="absolute bottom-6 text-center mt-100 w-full z-20"
  >
    <p className="text-xs uppercase tracking-widest text-muted-foreground">
      Featured Hardware
    </p>

    <h3 className="text-lg font-semibold ">
      {products[index].name}
    </h3>
  </motion.div>
)}
        </div>
      </div>

      {/* bottom divider */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-border" />
    </section>
  );
}
