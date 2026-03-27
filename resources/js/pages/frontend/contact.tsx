import { Link } from '@inertiajs/react'
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    LifeBuoy,
    Send
} from 'lucide-react'
import React, { useState } from 'react'
import PublicLayout from '@/layouts/frontend/publiclayout'

export default function Contact() {

    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log(form)
        alert('Message sent successfully!')
        setForm({ name: '', email: '', phone: '', message: '' })
    }

    return (
        <PublicLayout>

        {/* HERO */}
        <section
        className="relative py-32 text-white"
        style={{
            backgroundImage: "url('/images/contact.jpeg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}
        >

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative container-standard text-center">

        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
        Contact SOPANE
        </h1>

        <p className="text-xl max-w-3xl mx-auto mb-8 text-gray-200">
        Need maritime connectivity solutions, satellite systems, or
        marine equipment? Our specialists are ready to assist you.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
        <Link
        href="/services"
        className="bg-teal-500 hover:bg-teal-600 px-6 py-3 rounded-lg font-semibold transition"
        >
        Explore Services
        </Link>

        <Link
        href="/products"
        className="bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold"
        >
        Browse Equipment
        </Link>
        </div>

        </div>
        </section>


        {/* CONTACT INFO CARDS */}
        <section className="section-soft py-20">

        <div className="container-standard grid md:grid-cols-4 gap-8">

        <div className="card-soft text-center p-8">
        <MapPin className="mx-auto mb-4 text-teal-500" size={32}/>
        <h3 className="font-semibold text-lg mb-2">Office</h3>
        <p className="text-sm text-slate-600">
        Port Harcourt, Rivers State
        </p>
        </div>

        <div className="card-soft text-center p-8">
        <Mail className="mx-auto mb-4 text-teal-500" size={32}/>
        <h3 className="font-semibold text-lg mb-2">Email</h3>
        <p className="text-sm text-slate-600">
        info@sopane.com
        </p>
        </div>

        <div className="card-soft text-center p-8">
        <Phone className="mx-auto mb-4 text-teal-500" size={32}/>
        <h3 className="font-semibold text-lg mb-2">Phone</h3>
        <p className="text-sm text-slate-600">
        +234 801 234 5678
        </p>
        </div>

        <div className="card-soft text-center p-8">
        <Clock className="mx-auto mb-4 text-teal-500" size={32}/>
        <h3 className="font-semibold text-lg mb-2">Response Time</h3>
        <p className="text-sm text-slate-600">
        Within 24 hours
        </p>
        </div>

        </div>

        </section>


        {/* CONTACT FORM + MAP */}
        <section className="py-24">

        <div className="container-standard grid md:grid-cols-2 gap-16">

        {/* FORM */}
        <div className="card-soft p-10">

        <h2 className="text-3xl font-bold mb-6">
        Send Us a Message
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

        <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Full Name"
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-500"
        required
        />

        <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email Address"
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-500"
        required
        />

        <input
        type="text"
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="Phone Number"
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-500"
        />

        <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        placeholder="Your Message"
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-500 h-36"
        required
        />

        <button
        type="submit"
        className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold transition"
        >
        <Send size={18}/>
        Send Message
        </button>

        </form>

        </div>


        {/* MAP */}
        <div className="card-soft overflow-hidden rounded-2xl">

        <iframe
        src="https://www.google.com/maps?q=Port+Harcourt+Nigeria&output=embed"
        className="w-full h-full min-h-112.5"
        loading="lazy"
        />

        </div>

        </div>

        </section>


        {/* SUPPORT TYPES */}
        <section className="section-soft py-24">

        <div className="container-standard text-center">

        <h2 className="text-4xl font-bold mb-12">
        How Can We Help?
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

        {[
        'General Inquiry',
        'Technical Support',
        'Equipment Purchase',
        'Partnership'
        ].map((item) => (

        <div
        key={item}
        className="card-soft p-8 hover:shadow-lg transition"
        >

        <LifeBuoy className="mx-auto text-teal-500 mb-4"/>

        <h3 className="font-semibold">
        {item}
        </h3>

        </div>

        ))}

        </div>

        </div>

        </section>

        </PublicLayout>
    )
}