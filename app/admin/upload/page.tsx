"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, X, Copy, Check } from "lucide-react"
import Image from "next/image"

interface UploadedFile {
  url: string
  filename: string
  size: number
  type: string
}

export default function UploadPage() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [uploading, setUploading] = useState(false)
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files
    if (!selectedFiles || selectedFiles.length === 0) return

    setUploading(true)

    try {
      const uploadPromises = Array.from(selectedFiles).map(async (file) => {
        const formData = new FormData()
        formData.append("file", file)

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        })

        if (!response.ok) {
          throw new Error(`Failed to upload ${file.name}`)
        }

        return response.json()
      })

      const uploadedFiles = await Promise.all(uploadPromises)
      setFiles((prev) => [...prev, ...uploadedFiles])
    } catch (error) {
      console.error("Upload error:", error)
      alert("Erreur lors de l'upload des fichiers")
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (url: string) => {
    try {
      const response = await fetch("/api/delete", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      })

      if (!response.ok) {
        throw new Error("Failed to delete file")
      }

      setFiles((prev) => prev.filter((file) => file.url !== url))
    } catch (error) {
      console.error("Delete error:", error)
      alert("Erreur lors de la suppression du fichier")
    }
  }

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url)
    setCopiedUrl(url)
    setTimeout(() => setCopiedUrl(null), 2000)
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Gestion des fichiers</h1>
          <p className="text-muted-foreground">Uploadez et gérez vos images pour les projets</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Upload de fichiers</CardTitle>
            <CardDescription>Sélectionnez des images à uploader sur Vercel Blob</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center w-full">
              <label
                htmlFor="file-upload"
                className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-12 h-12 mb-4 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold">Cliquez pour uploader</span> ou glissez-déposez
                  </p>
                  <p className="text-xs text-muted-foreground">PNG, JPG, GIF jusqu'à 10MB</p>
                </div>
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  disabled={uploading}
                />
              </label>
            </div>
            {uploading && <p className="text-center mt-4 text-sm text-muted-foreground">Upload en cours...</p>}
          </CardContent>
        </Card>

        {files.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Fichiers uploadés ({files.length})</CardTitle>
              <CardDescription>Cliquez sur l'URL pour la copier dans le presse-papier</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {files.map((file) => (
                  <div key={file.url} className="relative group border rounded-lg overflow-hidden bg-card">
                    {file.type.startsWith("image/") && (
                      <div className="relative aspect-video bg-muted">
                        <Image src={file.url || "/placeholder.svg"} alt={file.filename} fill className="object-cover" />
                      </div>
                    )}
                    <div className="p-3 space-y-2">
                      <p className="text-sm font-medium truncate">{file.filename}</p>
                      <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(2)} KB</p>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 bg-transparent"
                          onClick={() => copyToClipboard(file.url)}
                        >
                          {copiedUrl === file.url ? (
                            <>
                              <Check className="w-3 h-3 mr-1" />
                              Copié
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 mr-1" />
                              URL
                            </>
                          )}
                        </Button>
                        <Button variant="destructive" size="sm" onClick={() => handleDelete(file.url)}>
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
