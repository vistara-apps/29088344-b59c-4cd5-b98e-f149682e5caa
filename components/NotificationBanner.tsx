'use client'

import { useState, useEffect } from 'react'
import { X, CheckCircle, AlertTriangle, Info, Bell } from 'lucide-react'

interface NotificationBannerProps {
  variant?: 'info' | 'warning' | 'success' | 'error'
  title: string
  message: string
  onClose?: () => void
  autoClose?: boolean
  autoCloseDelay?: number
  className?: string
}

export function NotificationBanner({
  variant = 'info',
  title,
  message,
  onClose,
  autoClose = false,
  autoCloseDelay = 5000,
  className = ''
}: NotificationBannerProps) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    if (autoClose && autoCloseDelay > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false)
        onClose?.()
      }, autoCloseDelay)

      return () => clearTimeout(timer)
    }
  }, [autoClose, autoCloseDelay, onClose])

  const handleClose = () => {
    setIsVisible(false)
    onClose?.()
  }

  if (!isVisible) return null

  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return 'bg-green-500/10 border-green-500/20 text-green-400'
      case 'warning':
        return 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
      case 'error':
        return 'bg-red-500/10 border-red-500/20 text-red-400'
      case 'info':
      default:
        return 'bg-blue-500/10 border-blue-500/20 text-blue-400'
    }
  }

  const getIcon = () => {
    switch (variant) {
      case 'success':
        return <CheckCircle className="h-5 w-5" />
      case 'warning':
        return <AlertTriangle className="h-5 w-5" />
      case 'error':
        return <AlertTriangle className="h-5 w-5" />
      case 'info':
      default:
        return <Info className="h-5 w-5" />
    }
  }

  return (
    <div className={`border rounded-lg p-4 ${getVariantStyles()} ${className}`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          {getIcon()}
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-text">
            {title}
          </h4>
          <p className="text-sm text-muted mt-1">
            {message}
          </p>
        </div>

        <button
          onClick={handleClose}
          className="flex-shrink-0 p-1 hover:bg-black/10 rounded transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

// Notification center component
interface NotificationItem {
  id: string
  type: 'new_clip' | 'session_starting' | 'recipe_ready' | 'general'
  title: string
  message: string
  timestamp: Date
  read: boolean
}

interface NotificationCenterProps {
  notifications: NotificationItem[]
  onMarkAsRead?: (id: string) => void
  onClearAll?: () => void
  className?: string
}

export function NotificationCenter({
  notifications,
  onMarkAsRead,
  onClearAll,
  className = ''
}: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-muted hover:text-text transition-colors"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-surface border border-muted rounded-lg shadow-lg z-50">
          <div className="p-4 border-b border-muted">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-text">Notifications</h3>
              {notifications.length > 0 && (
                <button
                  onClick={onClearAll}
                  className="text-sm text-muted hover:text-text transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-muted">
                <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No notifications yet</p>
              </div>
            ) : (
              <div className="divide-y divide-muted/20">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 hover:bg-muted/10 transition-colors ${
                      !notification.read ? 'bg-primary/5' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        {!notification.read && (
                          <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-text">
                          {notification.title}
                        </h4>
                        <p className="text-sm text-muted mt-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted mt-2">
                          {notification.timestamp.toLocaleString()}
                        </p>
                      </div>

                      {!notification.read && onMarkAsRead && (
                        <button
                          onClick={() => onMarkAsRead(notification.id)}
                          className="flex-shrink-0 text-xs text-primary hover:underline"
                        >
                          Mark read
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

