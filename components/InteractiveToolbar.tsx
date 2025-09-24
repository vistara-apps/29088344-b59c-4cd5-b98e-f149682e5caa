'use client'

import { useState } from 'react'
import { MessageCircle, Heart, ThumbsUp, Laugh, Send, X } from 'lucide-react'
import { ClipButton } from './ClipButton'

interface InteractiveToolbarProps {
  variant?: 'chat' | 'reaction' | 'qa'
  onSendMessage?: (message: string) => void
  onSendReaction?: (reaction: string) => void
  onStartClip?: () => void
  onStopClip?: () => void
  isClipping?: boolean
  className?: string
}

export function InteractiveToolbar({
  variant = 'reaction',
  onSendMessage,
  onSendReaction,
  onStartClip,
  onStopClip,
  isClipping = false,
  className = ''
}: InteractiveToolbarProps) {
  const [message, setMessage] = useState('')
  const [showChat, setShowChat] = useState(false)
  const [showReactions, setShowReactions] = useState(false)

  const reactions = [
    { emoji: '👍', label: 'Like', icon: ThumbsUp },
    { emoji: '❤️', label: 'Love', icon: Heart },
    { emoji: '😂', label: 'Laugh', icon: Laugh },
    { emoji: '👏', label: 'Applause', icon: ThumbsUp },
  ]

  const handleSendMessage = () => {
    if (message.trim() && onSendMessage) {
      onSendMessage(message.trim())
      setMessage('')
      setShowChat(false)
    }
  }

  const handleSendReaction = (reaction: string) => {
    if (onSendReaction) {
      onSendReaction(reaction)
      setShowReactions(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (variant === 'chat') {
    return (
      <div className={`bg-surface border border-muted rounded-lg p-4 ${className}`}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-text">Chat with Chef</h3>
          <button
            onClick={() => setShowChat(!showChat)}
            className="text-muted hover:text-text transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
          </button>
        </div>

        {showChat && (
          <div className="space-y-3">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask the chef a question..."
              className="input w-full resize-none"
              rows={3}
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowChat(false)}
                className="btn-secondary text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleSendMessage}
                disabled={!message.trim()}
                className="btn-primary text-sm flex items-center space-x-1"
              >
                <Send className="h-3 w-3" />
                <span>Send</span>
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  if (variant === 'qa') {
    return (
      <div className={`bg-surface border border-muted rounded-lg p-4 ${className}`}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-text">Q&A Session</h3>
          <button
            onClick={() => setShowChat(!showChat)}
            className="text-muted hover:text-text transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
          </button>
        </div>

        {showChat && (
          <div className="space-y-3">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask your question to the chef..."
              className="input w-full resize-none"
              rows={3}
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowChat(false)}
                className="btn-secondary text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleSendMessage}
                disabled={!message.trim()}
                className="btn-primary text-sm flex items-center space-x-1"
              >
                <Send className="h-3 w-3" />
                <span>Ask Question</span>
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  // Default reaction variant
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {/* Clipping button */}
      <ClipButton
        variant="record"
        isRecording={isClipping}
        onClick={isClipping ? onStopClip : onStartClip}
      />

      {/* Reaction button */}
      <div className="relative">
        <button
          onClick={() => setShowReactions(!showReactions)}
          className="flex items-center space-x-2 px-4 py-2 bg-surface hover:bg-muted/20 text-text border border-muted rounded-lg transition-colors"
        >
          <span>React</span>
          <Heart className="h-4 w-4" />
        </button>

        {showReactions && (
          <div className="absolute bottom-full mb-2 left-0 bg-surface border border-muted rounded-lg p-2 shadow-lg z-10">
            <div className="flex space-x-1">
              {reactions.map((reaction) => (
                <button
                  key={reaction.emoji}
                  onClick={() => handleSendReaction(reaction.emoji)}
                  className="p-2 hover:bg-muted/20 rounded transition-colors"
                  title={reaction.label}
                >
                  <span className="text-lg">{reaction.emoji}</span>
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowReactions(false)}
              className="absolute top-1 right-1 p-1 hover:bg-muted/20 rounded transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>

      {/* Chat toggle */}
      <button
        onClick={() => setShowChat(!showChat)}
        className="flex items-center space-x-2 px-4 py-2 bg-surface hover:bg-muted/20 text-text border border-muted rounded-lg transition-colors"
      >
        <MessageCircle className="h-4 w-4" />
        <span>Chat</span>
      </button>

      {showChat && (
        <div className="absolute bottom-full mb-2 right-0 bg-surface border border-muted rounded-lg p-3 shadow-lg z-10 w-80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Quick Chat</span>
            <button
              onClick={() => setShowChat(false)}
              className="text-muted hover:text-text"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Send a message..."
            className="input w-full resize-none text-sm"
            rows={2}
          />
          <div className="flex justify-end mt-2">
            <button
              onClick={handleSendMessage}
              disabled={!message.trim()}
              className="btn-primary text-sm"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

