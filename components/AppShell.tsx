'use client'

import { ReactNode } from 'react'
import Link from 'next/link'
import { ChefHat, Search, User, Heart, Plus } from 'lucide-react'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Header */}
      <header className="border-b border-muted/20 bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <ChefHat className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-primary">Culinary Clicks</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-6">
              <Link
                href="/discover"
                className="flex items-center space-x-1 text-muted hover:text-text transition-colors"
              >
                <Search className="h-4 w-4" />
                <span>Discover</span>
              </Link>
              <Link
                href="/create"
                className="flex items-center space-x-1 btn-primary"
              >
                <Plus className="h-4 w-4" />
                <span>Create Session</span>
              </Link>
              <Link
                href="/bookmarks"
                className="flex items-center space-x-1 text-muted hover:text-text transition-colors"
              >
                <Heart className="h-4 w-4" />
                <span>Bookmarks</span>
              </Link>
              <Link
                href="/profile"
                className="flex items-center space-x-1 text-muted hover:text-text transition-colors"
              >
                <User className="h-4 w-4" />
                <span>Profile</span>
              </Link>
            </nav>

            {/* Mobile menu button */}
            <button className="md:hidden p-2">
              <div className="w-6 h-6 flex flex-col justify-center">
                <span className="block w-full h-0.5 bg-text mb-1"></span>
                <span className="block w-full h-0.5 bg-text mb-1"></span>
                <span className="block w-full h-0.5 bg-text"></span>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-muted/20 bg-surface/30 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <ChefHat className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold text-primary">Culinary Clicks</span>
              </div>
              <p className="text-muted text-sm max-w-md">
                Share, experience, and learn global recipes live. Join interactive cooking sessions,
                clip your favorite moments, and download premium recipe cards.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-sm text-muted">
                <li><Link href="/discover" className="hover:text-text transition-colors">Discover Sessions</Link></li>
                <li><Link href="/create" className="hover:text-text transition-colors">Create Session</Link></li>
                <li><Link href="/bookmarks" className="hover:text-text transition-colors">My Bookmarks</Link></li>
                <li><Link href="/profile" className="hover:text-text transition-colors">Profile</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted">
                <li><Link href="/help" className="hover:text-text transition-colors">Help Center</Link></li>
                <li><Link href="/contact" className="hover:text-text transition-colors">Contact Us</Link></li>
                <li><Link href="/terms" className="hover:text-text transition-colors">Terms of Service</Link></li>
                <li><Link href="/privacy" className="hover:text-text transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-muted/20 mt-8 pt-8 text-center text-sm text-muted">
            <p>&copy; 2024 Culinary Clicks. Built with ❤️ for food lovers worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

