"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// Type pour un projet
interface Project {
  id: string
  title: string
  date: string
  tags: string[]
  description: string
  thumbnail: string
  images: string[]
}

// DONNÉES D'EXEMPLE - Remplacer par vos vraies données
// TODO: Remplacer par un appel API ou une base de données
const EXAMPLE_PROJECTS: Project[] = [
  {
    id: "1",
    title: "Villa Nahla",
    date: "Janvier 2025",
    tags: ["Résidentiel", "Moderne", "Luxe"],
    description:
      "Une villa contemporaine de 450m² alliant design minimaliste et confort. Intégration harmonieuse avec le paysage environnant.",
    thumbnail: "/villa-nahla-exterior-day.jpg",
    images: [
      "/villa-nahla-exterior-day.jpg",
      "/villa-nahla-exterior-night.jpg",
      "https://res.cloudinary.com/dadmqor6r/image/upload/v1760654647/Enscape_2024-01-04-14-18-00_Scene_8_qvvsi2.jpg",
      "https://res.cloudinary.com/dadmqor6r/image/upload/v1760654647/Enscape_2024-01-04-14-18-00_Scene_7_uizvdm.jpg",
      "https://res.cloudinary.com/dadmqor6r/image/upload/v1760654646/Enscape_2024-01-04-14-18-00_Scene_6_f75n6l.jpg",
      "https://res.cloudinary.com/dadmqor6r/image/upload/v1760654646/Enscape_2024-01-04-14-18-00_Scene_3_yrxui2.jpg",
      "https://res.cloudinary.com/dadmqor6r/image/upload/v1760654644/Enscape_2024-01-04-14-18-00_Scene_5_hwndqx.jpg",
    ],
  },
  {
    id: "2",
    title: "Immeuble de Bureaux Rabat",
    date: "Décembre 2024",
    tags: ["Commercial", "Durable", "Innovation"],
    description:
      "Complexe de bureaux de 8 étages avec certification environnementale. Façade ventilée et espaces verts intégrés.",
    thumbnail: "/modern-office-building.png",
    images: [
      "/modern-office-building-facade.jpg",
      "/office-building-lobby.png",
      "/modern-open-space-office.jpg",
      "/meeting-room-office.jpg",
    ],
  },
  {
    id: "3",
    title: "Centre Culturel Marrakech",
    date: "Novembre 2024",
    tags: ["Culturel", "Traditionnel", "Contemporain"],
    description: "Espace culturel de 2000m² fusionnant architecture traditionnelle marocaine et design contemporain.",
    thumbnail: "/moroccan-cultural-center.jpg",
    images: [
      "/moroccan-cultural-center-facade.jpg",
      "/modern-auditorium.png",
      "/art-gallery-interior.png",
      "/moroccan-patio-courtyard.jpg",
    ],
  },
  {
    id: "4",
    title: "Centre Culturel Marrakech",
    date: "Novembre 2024",
    tags: ["Culturel", "Traditionnel", "Contemporain"],
    description: "Espace culturel de 2000m² fusionnant architecture traditionnelle marocaine et design contemporain.",
    thumbnail: "/moroccan-cultural-center.jpg",
    images: [
      "/moroccan-cultural-center-facade.jpg",
      "/modern-auditorium.png",
      "/art-gallery-interior.png",
      "/moroccan-patio-courtyard.jpg",
    ],
  },
  {
    id: "5",
    title: "Centre Culturel Marrakech",
    date: "Novembre 2024",
    tags: ["Culturel", "Traditionnel", "Contemporain"],
    description: "Espace culturel de 2000m² fusionnant architecture traditionnelle marocaine et design contemporain.",
    thumbnail: "/moroccan-cultural-center.jpg",
    images: [
      "/moroccan-cultural-center-facade.jpg",
      "/modern-auditorium.png",
      "/art-gallery-interior.png",
      "/moroccan-patio-courtyard.jpg",
    ],
  },
  {
    id: "6",
    title: "Centre Culturel Marrakech",
    date: "Novembre 2024",
    tags: ["Culturel", "Traditionnel", "Contemporain"],
    description: "Espace culturel de 2000m² fusionnant architecture traditionnelle marocaine et design contemporain.",
    thumbnail: "/moroccan-cultural-center.jpg",
    images: [
      "/moroccan-cultural-center-facade.jpg",
      "/modern-auditorium.png",
      "/art-gallery-interior.png",
      "/moroccan-patio-courtyard.jpg",
    ],
  },
  {
    id: "7",
    title: "Centre Culturel Marrakech",
    date: "Novembre 2024",
    tags: ["Culturel", "Traditionnel", "Contemporain"],
    description: "Espace culturel de 2000m² fusionnant architecture traditionnelle marocaine et design contemporain.",
    thumbnail: "/moroccan-cultural-center.jpg",
    images: [
      "/moroccan-cultural-center-facade.jpg",
      "/modern-auditorium.png",
      "/art-gallery-interior.png",
      "/moroccan-patio-courtyard.jpg",
    ],
  },
  {
    id: "8",
    title: "Centre Culturel Marrakech",
    date: "Novembre 2024",
    tags: ["Culturel", "Traditionnel", "Contemporain"],
    description: "Espace culturel de 2000m² fusionnant architecture traditionnelle marocaine et design contemporain.",
    thumbnail: "/moroccan-cultural-center.jpg",
    images: [
      "/moroccan-cultural-center-facade.jpg",
      "/modern-auditorium.png",
      "/art-gallery-interior.png",
      "/moroccan-patio-courtyard.jpg",
    ],
  },
  {
    id: "9",
    title: "Centre Culturel Marrakech",
    date: "Novembre 2024",
    tags: ["Culturel", "Traditionnel", "Contemporain"],
    description: "Espace culturel de 2000m² fusionnant architecture traditionnelle marocaine et design contemporain.",
    thumbnail: "/moroccan-cultural-center.jpg",
    images: [
      "/moroccan-cultural-center-facade.jpg",
      "/modern-auditorium.png",
      "/art-gallery-interior.png",
      "/moroccan-patio-courtyard.jpg",
    ],
  },
  {
    id: "10",
    title: "Centre Culturel Marrakech",
    date: "Novembre 2024",
    tags: ["Culturel", "Traditionnel", "Contemporain"],
    description: "Espace culturel de 2000m² fusionnant architecture traditionnelle marocaine et design contemporain.",
    thumbnail: "/moroccan-cultural-center.jpg",
    images: [
      "/moroccan-cultural-center-facade.jpg",
      "/modern-auditorium.png",
      "/art-gallery-interior.png",
      "/moroccan-patio-courtyard.jpg",
    ],
  },
  {
    id: "11",
    title: "Centre Culturel Marrakech",
    date: "Novembre 2024",
    tags: ["Culturel", "Traditionnel", "Contemporain"],
    description: "Espace culturel de 2000m² fusionnant architecture traditionnelle marocaine et design contemporain.",
    thumbnail: "/moroccan-cultural-center.jpg",
    images: [
      "/moroccan-cultural-center-facade.jpg",
      "/modern-auditorium.png",
      "/art-gallery-interior.png",
      "/moroccan-patio-courtyard.jpg",
    ],
  },
  {
    id: "12",
    title: "Centre Culturel Marrakech",
    date: "Novembre 2024",
    tags: ["Culturel", "Traditionnel", "Contemporain"],
    description: "Espace culturel de 2000m² fusionnant architecture traditionnelle marocaine et design contemporain.",
    thumbnail: "/moroccan-cultural-center.jpg",
    images: [
      "/moroccan-cultural-center-facade.jpg",
      "/modern-auditorium.png",
      "/art-gallery-interior.png",
      "/moroccan-patio-courtyard.jpg",
    ],
  },
  {
    id: "13",
    title: "Centre Culturel Marrakech",
    date: "Novembre 2024",
    tags: ["Culturel", "Traditionnel", "Contemporain"],
    description: "Espace culturel de 2000m² fusionnant architecture traditionnelle marocaine et design contemporain.",
    thumbnail: "/moroccan-cultural-center.jpg",
    images: [
      "/moroccan-cultural-center-facade.jpg",
      "/modern-auditorium.png",
      "/art-gallery-interior.png",
      "/moroccan-patio-courtyard.jpg",
    ],
  },
  {
    id: "14",
    title: "Centre Culturel Marrakech",
    date: "Novembre 2024",
    tags: ["Culturel", "Traditionnel", "Contemporain"],
    description: "Espace culturel de 2000m² fusionnant architecture traditionnelle marocaine et design contemporain.",
    thumbnail: "/moroccan-cultural-center.jpg",
    images: [
      "/moroccan-cultural-center-facade.jpg",
      "/modern-auditorium.png",
      "/art-gallery-interior.png",
      "/moroccan-patio-courtyard.jpg",
    ],
  },
]

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [project, setProject] = useState<Project | null>(null)

  // Charger le projet basé sur l'ID
  useEffect(() => {
    const projectId = params.id as string
    // TODO: Remplacer par un appel API réel
    const foundProject = EXAMPLE_PROJECTS.find((p) => p.id === projectId)
    setProject(foundProject || null)
  }, [params.id])

  // Navigation au clavier
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        router.back()
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        goToPrevious()
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        goToNext()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [currentImageIndex, project])

  const goToNext = () => {
    if (!project) return
    setCurrentImageIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1))
  }

  const goToPrevious = () => {
    if (!project) return
    setCurrentImageIndex((prev) => (prev === 0 ? project.images.length - 1 : prev - 1))
  }

  // Si le projet n'existe pas
  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Projet non trouvé</h1>
          <p className="text-muted-foreground mb-6">Le projet que vous recherchez n'existe pas.</p>
          <Button onClick={() => router.back()}>Retour</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header avec bouton retour */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="text-white hover:bg-white/10 gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour
          </Button>
          <div className="text-white text-sm">
            {currentImageIndex + 1} / {project.images.length}
          </div>
        </div>
      </header>

      {/* Contenu principal */}
      <div className="pt-20 min-h-screen flex flex-col lg:flex-row">
        {/* Zone carrousel - 70% sur desktop */}
        <div className="flex-1 relative flex items-center justify-center p-4 lg:p-8 min-h-[60vh] lg:min-h-screen">
          {/* Image actuelle */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
              className="relative w-full h-full max-h-[70vh] lg:max-h-[80vh]"
            >
              <Image
                src={project.images[currentImageIndex] || "/placeholder.svg"}
                alt={`${project.title} - Image ${currentImageIndex + 1}`}
                fill
                className="object-contain"
                priority
              />
            </motion.div>
          </AnimatePresence>

          {/* Boutons navigation */}
          {project.images.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 h-12 w-12"
                onClick={goToPrevious}
                aria-label="Image précédente"
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 h-12 w-12"
                onClick={goToNext}
                aria-label="Image suivante"
              >
                <ChevronRight className="h-8 w-8" />
              </Button>
            </>
          )}
        </div>

        {/* Zone informations - 30% sur desktop */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:w-[400px] bg-background p-6 lg:p-8 overflow-y-auto"
        >
          <h1 className="text-3xl font-bold mb-2">{project.title}</h1>
          <p className="text-muted-foreground mb-4">{project.date}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground leading-relaxed">{project.description}</p>
            </div>

            {/* Miniatures */}
            {project.images.length > 1 && (
              <div>
                <h3 className="font-semibold mb-3">Galerie ({project.images.length} images)</h3>
                <div className="grid grid-cols-3 gap-2">
                  {project.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`relative aspect-square rounded overflow-hidden border-2 transition-all ${
                        index === currentImageIndex
                          ? "border-primary ring-2 ring-primary ring-offset-2"
                          : "border-transparent hover:border-muted-foreground"
                      }`}
                    >
                      <Image
                        src={image || "/placeholder.svg"}
                        alt={`Miniature ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Instructions de navigation */}
            <div className="pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground">
                <strong>Navigation :</strong>
                <br />• Utilisez les flèches ← → pour naviguer
                <br />• Appuyez sur Échap pour revenir
                <br />• Cliquez sur les miniatures pour accéder directement
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
