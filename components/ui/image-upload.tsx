"use client"

import { useState, useRef, useCallback } from "react"
import { Camera, Upload, X, Image as ImageIcon, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ImageUploadProps {
  value?: string[]
  onChange: (images: string[]) => void
  maxImages?: number
  className?: string
}

export function ImageUpload({
  value = [],
  onChange,
  maxImages = 5,
  className,
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return

    setIsUploading(true)

    const newImages: string[] = []

    for (let i = 0; i < files.length && value.length + newImages.length < maxImages; i++) {
      const file = files[i]
      if (file.type.startsWith("image/")) {
        const reader = new FileReader()
        await new Promise<void>((resolve) => {
          reader.onload = (e) => {
            if (e.target?.result) {
              newImages.push(e.target.result as string)
            }
            resolve()
          }
          reader.readAsDataURL(file)
        })
      }
    }

    onChange([...value, ...newImages])
    setIsUploading(false)
  }, [value, onChange, maxImages])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileSelect(e.dataTransfer.files)
  }, [handleFileSelect])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const removeImage = (index: number) => {
    onChange(value.filter((_, i) => i !== index))
  }

  const canAddMore = value.length < maxImages

  return (
    <div className={cn("space-y-4", className)}>
      {/* Upload area */}
      {canAddMore && (
        <div
          className={cn(
            "relative rounded-xl border-2 border-dashed transition-all duration-200",
            isDragging
              ? "border-primary bg-primary/5"
              : "border-border/50 bg-secondary/20 hover:border-border hover:bg-secondary/30",
            isUploading && "pointer-events-none opacity-60"
          )}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="flex flex-col items-center justify-center py-8 px-4">
            {isUploading ? (
              <Loader2 className="h-10 w-10 text-primary animate-spin mb-3" />
            ) : (
              <div className="p-3 rounded-full bg-primary/10 mb-3">
                <ImageIcon className="h-6 w-6 text-primary" />
              </div>
            )}
            
            <p className="text-sm font-medium text-foreground mb-1">
              {isUploading ? "Uploading..." : "Upload images"}
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              Drag and drop or click to select ({value.length}/{maxImages})
            </p>

            <div className="flex flex-wrap gap-2 justify-center">
              {/* File upload button */}
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="border-border/50"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
              >
                <Upload className="h-4 w-4 mr-2" />
                Choose Files
              </Button>

              {/* Camera button for mobile */}
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="border-border/50"
                onClick={() => cameraInputRef.current?.click()}
                disabled={isUploading}
              >
                <Camera className="h-4 w-4 mr-2" />
                Take Photo
              </Button>
            </div>
          </div>

          {/* Hidden file inputs */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => handleFileSelect(e.target.files)}
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => handleFileSelect(e.target.files)}
          />
        </div>
      )}

      {/* Image previews */}
      {value.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {value.map((image, index) => (
            <div
              key={index}
              className="relative group aspect-square rounded-lg overflow-hidden bg-secondary/30 animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <img
                src={image}
                alt={`Upload ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  className="h-8 w-8 p-0 rounded-full"
                  onClick={() => removeImage(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
