"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"
import React, { useState, useEffect } from "react"

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("tous")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const [showNavbar, setShowNavbar] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  // Scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) element.scrollIntoView({ behavior: "smooth" })
  }

  // Handle scroll to show/hide navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShowNavbar(false)
      } else {
        setShowNavbar(true)
      }
      setLastScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage(null)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitMessage({
          type: "success",
          text: data.message || "Merci pour votre message ! Nous vous contacterons bientôt.",
        })
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
      } else {
        setSubmitMessage({
          type: "error",
          text: data.error || "Une erreur est survenue. Veuillez réessayer.",
        })
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      setSubmitMessage({
        type: "error",
        text: "Une erreur est survenue lors de l'envoi. Veuillez réessayer.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const projects = [
    {
      id: 1,
      title: "Villa N Hmammamt",
      size: "500 m²",
      image: "/villa-nahla-exterior-day.jpg",
      category: "villa",
    },
    {
      id: 2,
      title: "Villa AI KANTAOUI",
      size: " 700 m²",
      image: "/t4.jpg",
      category: "villa",
    },
    {
      id: 3,
      title: "VILLA TB SOUSSE",
      size: "700  m²",
      image: "/IMG-20250919-WA0009.jpg",
      category: "villa",
    },
    {
      id: 4,
      title: "VILLA GOLF",
      size: "1 000 m²",
      image: "/vue_Photo-5.jpg",
      category: "villa",
    },
    {
      id: 5,
      title: "VILLA MORNEG",
      size: "1 000 m²",
      image: "/Perspective05.jpg",
      category: "villa",
    },
    {
      id: 6,
      title: "HOTEL SENTIDO MARILLIA",
      size: "7 000 m²",
      image: "/enscape-sentido.png",
      category: "hôtellerie",
    },
    {
      id: 7,
      title: "Hotel ROSA BEACH",
      size: "7 000 m²",
      image: "https://res.cloudinary.com/dadmqor6r/image/upload/v1760691036/2_12_-_Photo_bccgvi.jpg",
      category: "hôtellerie",
    },
    {
      id: 8,
      title: "TADI SAHLOUL",
      size: "7 000 m²",
      image: "https://res.cloudinary.com/dadmqor6r/image/upload/v1760650900/tadisahloul2_yhwbf5.jpg",
      category: "immeuble",
    },
    {
      id: 9,
      title: "LE RELAIS",
      size: "7 000 m²",
      image: "https://res.cloudinary.com/dadmqor6r/image/upload/v1760654191/484905443_1157179642773100_9185014011039794222_n_khgpxc.jpg",
      category: "immeuble",
    },
    {
      id: 10,
      title: "TADI KHZEMA",
      size: "7 000 m²",
      image: "https://res.cloudinary.com/dadmqor6r/image/upload/v1760651437/Enscape_2023-10-06-15-19-30_tgncxm.png",
      category: "immeuble",
    },
    {
      id: 11,
      title: "LE PORTAIL DE CARTAGE",
      size: "7 000 m²",
      image: "/modern-cubic-architecture-design.jpg",
      category: "immeuble",
    },
    {
      id: 12,
      title: "HIGH TECH",
      size: "7 000 m²",
      image: "/modern-cubic-architecture-design.jpg",
      category: "immeuble",
    },
  ]

  const filteredProjects =
    selectedCategory === "tous" ? projects : projects.filter((project) => project.category === selectedCategory)

  const categories = [
    { id: "tous", label: "TOUS" },
    { id: "batimentcivil", label: "BATIMENT CIVIL" },
    { id: "hôtellerie", label: "HOTELLERIE" },
    { id: "immeuble", label: "IMMEUBLE" },
    { id: "tertiaire", label: "TERTIAIRE" },
    { id: "villa", label: "VILLA" },
    { id: "interieur", label: "INTERIEUR" },
  ]

  return (
    <div className="min-h-screen bg-white">
      <header
  className={`fixed top-0 left-0 right-0 z-50 bg-transparent border-none shadow-none transition-transform duration-300 ${
    showNavbar ? "translate-y-0" : "-translate-y-full"
  }`}
>
  <div className="container mx-auto px-6 py-4 flex items-center justify-between">
    {/* Logo */}
    <Link href="/" className="flex items-center gap-3 group">
      <div className="w-16 h-16 relative transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
        <Image
          src="/logo1.jpg"
          alt="S.A.A ARCHI Logo"
          fill
          className="object-contain drop-shadow-md"
          priority
        />
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold tracking-[0.15em] text-white group-hover:text-gray-700 transition-all">
          S.A.A
        </span>
        <span className="text-xl font-light tracking-[0.3em] text-white uppercase">
          ARCHI
        </span>
      </div>
    </Link>

    {/* Desktop menu */}
    <nav className="hidden md:flex items-center gap-8">
      <button
        onClick={() => scrollToSection("accueil")}
        className="text-sm font-semibold font-sans hover:text-gray-200 transition-colors"
      >
        ACCUEIL
      </button>
      <button
        onClick={() => scrollToSection("projets")}
        className="text-sm font-semibold font-sans hover:text-gray-200 transition-colors"
      >
        PROJET
      </button>
      <button
        onClick={() => scrollToSection("contact")}
        className="text-sm font-semibold font-sans hover:text-gray-200 transition-colors"
      >
        CONTACT
      </button>
    </nav>

    {/* Desktop social icons */}
    <div className="hidden md:flex items-center gap-3">
      <a
        href="https://www.facebook.com/profile.php?id=61577686137153"
        target="_blank"
        rel="noopener noreferrer"
        className="w-9 h-9 border border-black rounded-full flex items-center justify-center text-black hover:bg-black hover:text-white hover:border-black transition-all"
      >
        <Facebook className="w-6 h-6" strokeWidth={2} />
      </a>
      <a
        href="https://www.instagram.com/saaarchi1/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-9 h-9 border border-black rounded-full flex items-center justify-center text-black hover:bg-black hover:text-white hover:border-black transition-all"
      >
        <Instagram className="w-6 h-6" strokeWidth={2} />
      </a>
      <a
        href="https://www.linkedin.com/in/sourour-aoun-allah-736a002a/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-9 h-9 border border-black rounded-full flex items-center justify-center text-black hover:bg-black hover:text-white hover:border-black transition-all"
      >
        <Linkedin className="w-6 h-6" strokeWidth={2} />
      </a>
    </div>

    {/* Mobile menu button */}
    <button className="md:hidden">
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  </div>
</header>


      <section id="accueil" className="relative h-screen w-full overflow-hidden pt-0 mt-0 group">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="https://res.cloudinary.com/dadmqor6r/video/upload/v1760657920/1016_1_cqgu13.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="text-center text-white px-6">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 text-balance">
              <span className="text-white drop-shadow-2xl tracking-[0.2em]">S.A.A</span>
              <span className="block text-4xl md:text-6xl font-light mt-4 tracking-[0.4em] text-white">ARCHI</span>
            </h1>
            <p className="text-xl md:text-2xl font-light tracking-wide">Du concept à la vie</p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-8 text-balance">
            Architecture Contemporaine
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
            Agence spécialisée dans l&#39;Architecture contemporaine, offrant un service complet couvrant le processus
            de création, de la conception architecturale à l&#39;achèvement de la construction, Créé par Me. Sourour
            Aoun Allah Mhalla depuit 1990.
          </p>
        </div>
      </section>

      <section id="projets" className="px-6 pb-20">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-12 pb-8 border-b border-gray-200">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 text-sm tracking-wide transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-black text-white"
                    : "bg-white text-gray-600 hover:text-black border border-gray-300 hover:border-black"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}>
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projets/${project.id}`}
                className="group relative h-80 overflow-hidden bg-gray-100 rounded-lg shadow-md transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-center px-6">
                    <h3 className="text-2xl font-light mb-2">{project.title}</h3>
                    <p className="text-sm">{project.size}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-8 text-balance">
            Architecture Contemporaine
          </h2>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <p>
              Notre agence d'architecture se distingue par son approche contemporaine et son engagement envers
              l'excellence dans chaque projet.
            </p>
            <p>
              Nous accompagnons nos clients tout au long du processus créatif, de la conception initiale jusqu'à la
              réalisation finale, en assurant une qualité irréprochable à chaque étape.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-20 bg-white">
      
        <div className="container mx-auto max-w-6xl">

          <h2 className="text-3xl md:text-4xl font-light mb-12 text-center">Contactez-nous</h2>


          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-6">S.A.A ARCHI</h3>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Agence spécialisée dans l'Architecture contemporaine. Nous sommes à votre écoute pour donner vie à vos
                  projets architecturaux.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-gray-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <a
                      href="mailto:contact@saa-archi.com.tn"
                      className="text-gray-600 hover:text-black transition-colors"
                    >
                      contact@saa-archi.com.tn
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-gray-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Téléphone</h4>
                    <a href="tel:+21698407855" className="text-gray-600 hover:text-black transition-colors">
                      +216 98 407 855
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-gray-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Localisation</h4>
                    <p className="text-gray-600">Le Relais Immobilière TEKAYA, Sousse, Tunisie</p>
                  </div>
                </div>

              </div>

              <div className="hidden md:flex items-center gap-3">
              <a
                href="https://www.facebook.com/profile.php?id=61577686137153"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-black hover:text-white hover:border-black transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/saaarchi1/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-black hover:text-white hover:border-black transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/sourour-aoun-allah-736a002a/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-black hover:text-white hover:border-black transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>


            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              {submitMessage && (
                <div
                  className={`mb-6 p-4 rounded ${
                    submitMessage.type === "success"
                      ? "bg-green-50 text-green-800 border border-green-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {submitMessage.text}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:border-black transition-colors"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:border-black transition-colors"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:border-black transition-colors"
                    placeholder="+216 XX XXX XXX"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Sujet *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:border-black transition-colors"
                    placeholder="Sujet de votre message"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:border-black transition-colors resize-none"
                    placeholder="Décrivez votre projet..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-black text-white py-4 px-6 hover:bg-gray-800 transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "ENVOI EN COURS..." : "ENVOYER LE MESSAGE"}
                </button>
              </form>
            </div>
          </div>

          <div className="relative left-1/2 right-1/2 w-screen -mx-[50vw] overflow-hidden border border-gray-200 rounded-none">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3193.8!2d10.6181959!3d35.8424573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd8b7d74410b19%3A0xe19e849d60e3a36a!2sLe%20Relais%20Immobili%C3%A8re%20TEKAYA!5e0!3m2!1sfr!2stn!4v1234567890123!5m2!1sfr!2stn"
    className="w-full h-[400px] border-0"
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="S.A.A ARCHI Location"
  />
</div>

        </div>
      </section>

      <footer className="px-6 py-8 border-t border-gray-200 bg-gray-50">
        <div className="container mx-auto text-center text-sm text-gray-600">
          © {new Date().getFullYear()} S.A.A ARCHI. Tous droits réservés.
        </div>

        <div className="hidden md:flex items-center gap-3">
              <a
                href="https://www.facebook.com/profile.php?id=61577686137153"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-black hover:text-white hover:border-black transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/saaarchi1/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-black hover:text-white hover:border-black transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/sourour-aoun-allah-736a002a/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-black hover:text-white hover:border-black transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
      </footer>
    </div>
  )
}
