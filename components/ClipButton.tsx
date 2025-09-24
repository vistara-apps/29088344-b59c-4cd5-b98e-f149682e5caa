'use client'

import { useState } from 'react'
import { Scissors, Square, Play } from 'lucide-react'

interface ClipButtonProps {
  variant?: 'record' | 'save' | 'play'
  isRecording?: boolean
  onClick?: () => void
  disabled?: boolean
  className?: string
}

export function ClipButton({
  variant = 'record',
  isRecording = false,
  onClick,
  disabled = false,
  className = ''
}: ClipButtonProps) {
  const [recording, setRecording] = useState(isRecording)

  const handleClick = () => {
    if (variant === 'record') {
      setRecording(!recording)
    }
    onClick?.()
  }

  const getButtonContent = () => {
    switch (variant) {
      case 'record':
        return recording ? (
          <>
            <Square className="h-4 w-4" />
            <span>Stop Clipping</span>
          </>
        ) : (
          <>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span>Start Clipping</span>
          </>
        )
      case 'save':
        return (
          <>
            <Scissors className="h-4 w-4" />
            <span>Save Clip</span>
          </>
        )
      case 'play':
        return (
          <>
            <Play className="h-4 w-4" />
            <span>Play Clip</span>
          </>
        )
      default:
        return null
    }
  }

  const getButtonStyles = () => {
    const baseStyles = "flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200"

    if (disabled) {
      return `${baseStyles} bg-muted/50 text-muted cursor-not-allowed`
    }

    switch (variant) {
      case 'record':
        return recording
          ? `${baseStyles} bg-red-600 hover:bg-red-700 text-white shadow-lg`
          : `${baseStyles} bg-primary hover:bg-primary/90 text-bg shadow-lg`
      case 'save':
        return `${baseStyles} bg-green-600 hover:bg-green-700 text-white`
      case 'play':
        return `${baseStyles} bg-blue-600 hover:bg-blue-700 text-white`
      default:
        return `${baseStyles} bg-surface hover:bg-muted/20 text-text border border-muted`
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`${getButtonStyles()} ${className}`}
    >
      {getButtonContent()}
    </button>
  )
}

