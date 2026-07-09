import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RECIPES } from '../data';
import { Recipe } from '../types';
import { Heart, Clock, Award, Share2, Bookmark, Check, X, Printer, Flame, Sparkles } from 'lucide-react';

export default function Recipes() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'mocktail' | 'cocktail' | 'dessert' | 'float'>('all');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  
  // State to track locally bookmarked recipe IDs
  const [savedRecipeIds, setSavedRecipeIds] = useState<string[]>([]);
  
  // State to track mock liked recipe IDs and counts
  const [likedRecipeIds, setLikedRecipeIds] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filters = [
    { id: 'all', name: 'All Recipes' },
    { id: 'cocktail', name: 'Savory & Glazes' },
    { id: 'float', name: 'Parlor Floats' },
    { id: 'dessert', name: 'Sweet Desserts' },
    { id: 'mocktail', name: 'Fresh Mocktails' }
  ];

  const filteredRecipes = activeFilter === 'all'
    ? RECIPES
    : RECIPES.filter((r) => r.category === activeFilter);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent card click modal trigger
    setSavedRecipeIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('Recipe removed from your digital cookbook!');
        return prev.filter((item) => item !== id);
      } else {
        showToast('Recipe saved to your digital cookbook!');
        return [...prev, id];
      }
    });
  };

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedRecipeIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        return prev.filter((item) => item !== id);
      } else {
        showToast('Thanks for rating this recipe!');
        return [...prev, id];
      }
    });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const triggerMockShare = (recipeName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const mockUrl = `${window.location.origin}/recipes/${recipeName.toLowerCase().replace(/\s+/g, '-')}`;
    navigator.clipboard.writeText(mockUrl);
    showToast('Recipe link copied to clipboard!');
  };

  return (
    <section
      id="recipes"
      className="relative bg-[#0F0206] py-24 lg:py-32 overflow-hidden border-t border-white/5"
    >
      {/* Background blobs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-gradient-to-tr from-[#611224] to-amber-500 opacity-15 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-amber-500 mb-3">
            Culinary Alchemy • Kitchen Secrets
          </p>
          <h2 className="font-sans font-black text-4xl md:text-5xl xl:text-6xl text-white tracking-tight leading-tight uppercase">
            Dr Pepper <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-[#D97706] italic">Kitchen Recipes</span>
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-6" />
        </div>

        {/* Categories Tabs Filter */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {filters.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={`px-5 py-2.5 rounded-full font-mono text-xs font-bold tracking-widest uppercase border transition-all duration-300 cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-amber-500 border-amber-500 text-black shadow-lg shadow-amber-500/20'
                  : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Recipes Responsive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredRecipes.map((recipe, idx) => {
              const isLiked = likedRecipeIds.includes(recipe.id);
              const isBookmarked = savedRecipeIds.includes(recipe.id);

              return (
                <motion.div
                  key={recipe.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  onClick={() => setSelectedRecipe(recipe)}
                  className="rounded-3xl overflow-hidden border border-white/5 bg-[#120306] hover:border-amber-500/30 shadow-xl cursor-pointer flex flex-col sm:flex-row group transition-all duration-300"
                >
                  {/* Photo area */}
                  <div className="w-full sm:w-2/5 aspect-square sm:aspect-auto relative bg-black/50 overflow-hidden">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    {/* Floating top category tag */}
                    <div className="absolute top-4 left-4 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md border border-white/10 text-[8px] font-mono font-bold uppercase tracking-widest text-amber-500">
                      {recipe.category}
                    </div>
                  </div>

                  {/* Details content area */}
                  <div className="w-full sm:w-3/5 p-6 flex flex-col justify-between">
                    <div>
                      {/* Technical specifications */}
                      <div className="flex items-center space-x-4 font-mono text-[9px] text-white/40 uppercase tracking-wider mb-2">
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5 text-amber-500" />
                          <span>{recipe.prepTime}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Award className="w-3.5 h-3.5 text-amber-500" />
                          <span>{recipe.difficulty}</span>
                        </span>
                      </div>

                      <h3 className="font-sans font-black text-lg text-white group-hover:text-amber-400 transition-colors uppercase leading-snug tracking-tight mb-3">
                        {recipe.name}
                      </h3>

                      <p className="text-white/60 text-xs leading-relaxed font-light line-clamp-3 mb-6">
                        {recipe.description}
                      </p>
                    </div>

                    {/* Toolbar footer segment */}
                    <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                      {/* Like button */}
                      <button
                        onClick={(e) => toggleLike(recipe.id, e)}
                        className={`flex items-center space-x-1 text-xs font-mono font-semibold transition-colors ${
                          isLiked ? 'text-red-500' : 'text-white/50 hover:text-white'
                        }`}
                        title="Rate Recipe"
                        aria-label="Like recipe"
                      >
                        <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500' : ''}`} />
                        <span>{recipe.likes + (isLiked ? 1 : 0)}</span>
                      </button>

                      <div className="flex items-center space-x-2">
                        {/* Share trigger */}
                        <button
                          onClick={(e) => triggerMockShare(recipe.name, e)}
                          className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-all duration-300"
                          title="Copy Link to share"
                          aria-label="Share recipe link"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>

                        {/* Save cookbook trigger */}
                        <button
                          onClick={(e) => toggleBookmark(recipe.id, e)}
                          className={`p-2 rounded-lg border transition-all duration-300 ${
                            isBookmarked
                              ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                              : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:border-white/20'
                          }`}
                          title="Save to your Cookbook"
                          aria-label="Save recipe"
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-500' : ''}`} />
                        </button>
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>

      {/* Culinary Step-by-Step detail modal */}
      <AnimatePresence>
        {selectedRecipe !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative w-full max-w-3xl bg-[#120306] border border-white/10 rounded-3xl p-6 md:p-8 shadow-3xl overflow-y-auto max-h-[90vh] text-left"
            >
              <button
                id="close-recipe-modal"
                onClick={() => setSelectedRecipe(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white cursor-pointer"
                aria-label="Close Recipe"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Recipe Intro */}
              <div className="flex flex-col md:flex-row gap-6 border-b border-white/5 pb-6 mb-6">
                <div className="w-full md:w-1/3 aspect-video md:aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-black">
                  <img
                    src={selectedRecipe.image}
                    alt={selectedRecipe.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="w-full md:w-2/3 flex flex-col justify-center">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500 block mb-1">
                    Dr Pepper Kitchen // Chapter {selectedRecipe.category}
                  </span>
                  <h3 className="font-sans font-black text-xl md:text-2xl text-white uppercase tracking-tight mb-2">
                    {selectedRecipe.name}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed font-light mb-4">
                    {selectedRecipe.description}
                  </p>
                  <div className="flex items-center space-x-6 font-mono text-[10px] text-white/40 uppercase">
                    <span className="flex items-center space-x-1.5">
                      <Clock className="w-4 h-4 text-amber-500" />
                      <span>{selectedRecipe.prepTime}</span>
                    </span>
                    <span className="flex items-center space-x-1.5">
                      <Award className="w-4 h-4 text-amber-500" />
                      <span>{selectedRecipe.difficulty}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Ingredients & Instructions columns */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                
                {/* Ingredients column */}
                <div className="col-span-1 md:col-span-5">
                  <h4 className="font-sans font-black text-xs uppercase text-white tracking-wider mb-4 flex items-center space-x-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>Ingredients list</span>
                  </h4>
                  <ul className="space-y-2 text-cream text-xs font-light">
                    {selectedRecipe.ingredients.map((ing, i) => (
                      <li key={i} className="flex items-start space-x-2 border-b border-white/5 pb-2">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Instructions column */}
                <div className="col-span-1 md:col-span-7 border-l border-white/5 md:pl-8">
                  <h4 className="font-sans font-black text-xs uppercase text-white tracking-wider mb-4 flex items-center space-x-1.5">
                    <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
                    <span>Step-By-Step Guide</span>
                  </h4>
                  <ol className="space-y-4 text-white/70 text-xs font-light">
                    {selectedRecipe.instructions.map((step, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-500 text-black font-mono font-bold text-[10px]">
                          {i + 1}
                        </span>
                        <p className="flex-1 leading-relaxed">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>

              </div>

              {/* Actions footer inside modal */}
              <div className="border-t border-white/5 pt-6 mt-8 flex justify-between items-center text-xs font-mono text-white/30">
                <div className="flex space-x-2">
                  <button
                    onClick={(e) => triggerMockShare(selectedRecipe.name, e)}
                    className="flex items-center space-x-1 px-3 py-1.5 bg-white/5 rounded-md hover:bg-white/10 text-white transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5 text-amber-500" />
                    <span>Share recipe</span>
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="flex items-center space-x-1 px-3 py-1.5 bg-white/5 rounded-md hover:bg-white/10 text-white transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print</span>
                  </button>
                </div>
                <span>DR PEPPER PATENTS // COOKING SECRETS</span>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Global Custom toast notification feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 30, x: '-50%' }}
            className="fixed bottom-10 left-1/2 z-50 bg-amber-500 text-black px-6 py-3 rounded-full font-mono text-xs font-black uppercase tracking-wider shadow-2xl flex items-center space-x-2 border border-yellow-200"
          >
            <Check className="w-4 h-4" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
