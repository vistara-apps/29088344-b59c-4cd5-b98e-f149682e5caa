'use client'

import { RecipeCard } from '@/lib/types'
import { Download, ChefHat, Clock, Users } from 'lucide-react'
import { useState } from 'react'

interface RecipeCardDisplayProps {
  recipe: RecipeCard
  variant?: 'view' | 'download'
  showPurchase?: boolean
  onPurchase?: (recipeId: string) => void
  onDownload?: (recipeId: string) => void
}

export function RecipeCardDisplay({
  recipe,
  variant = 'view',
  showPurchase = false,
  onPurchase,
  onDownload
}: RecipeCardDisplayProps) {
  const [isPurchased, setIsPurchased] = useState(false)

  const handlePurchase = async () => {
    if (onPurchase) {
      await onPurchase(recipe.cardId)
      setIsPurchased(true)
    }
  }

  const handleDownload = async () => {
    if (onDownload) {
      await onDownload(recipe.cardId)
    }
  }

  const formatPrice = (price: number) => {
    return `$${(price / 100).toFixed(2)}`
  }

  return (
    <div className="card max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-text mb-2">{recipe.title}</h2>
          <div className="flex items-center space-x-4 text-sm text-muted">
            <div className="flex items-center space-x-1">
              <ChefHat className="h-4 w-4" />
              <span>Premium Recipe</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>15-20 mins</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>Serves 4</span>
            </div>
          </div>
        </div>

        {variant === 'download' && (
          <div className="text-right">
            <div className="text-2xl font-bold text-primary mb-1">
              {formatPrice(recipe.price)}
            </div>
            <div className="text-sm text-muted">One-time purchase</div>
          </div>
        )}
      </div>

      {/* Ingredients */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-text mb-3">Ingredients</h3>
        <ul className="space-y-2">
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index} className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
              <span className="text-muted">{ingredient}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Instructions */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-text mb-3">Instructions</h3>
        <ol className="space-y-4">
          {recipe.instructions.map((instruction, index) => (
            <li key={index} className="flex space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-primary text-bg rounded-full flex items-center justify-center text-sm font-medium">
                {index + 1}
              </div>
              <p className="text-muted leading-relaxed">{instruction}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Tips */}
      {recipe.tips && recipe.tips.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-text mb-3">Chef Tips</h3>
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <ul className="space-y-2">
              {recipe.tips.map((tip, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <ChefHat className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex space-x-3">
        {showPurchase && !isPurchased ? (
          <button
            onClick={handlePurchase}
            className="btn-primary flex-1 flex items-center justify-center space-x-2"
          >
            <span>Purchase Recipe</span>
            <span className="font-bold">{formatPrice(recipe.price)}</span>
          </button>
        ) : (
          <button
            onClick={handleDownload}
            className="btn-primary flex-1 flex items-center justify-center space-x-2"
            disabled={!isPurchased && showPurchase}
          >
            <Download className="h-4 w-4" />
            <span>{isPurchased ? 'Download Recipe' : 'Purchase Required'}</span>
          </button>
        )}

        {variant === 'view' && (
          <button className="btn-secondary flex items-center justify-center space-x-2">
            <ChefHat className="h-4 w-4" />
            <span>View Full Recipe</span>
          </button>
        )}
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-muted/20">
        <p className="text-xs text-muted text-center">
          Recipe created on {recipe.createdAt.toLocaleDateString()} •
          Powered by Culinary Clicks
        </p>
      </div>
    </div>
  )
}

