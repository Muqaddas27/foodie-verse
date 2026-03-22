import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, User, BarChart, Flame, Printer, Share2, Bookmark } from 'lucide-react';
import { RECIPES, AUTHORS, type Recipe } from '../data';
import RecipeCard from '../components/RecipeCard';
import Newsletter from '../components/Newsletter';

const buildFallbackRecipeImage = (title: string, size: 'hero' | 'card' = 'hero') => {
  const dims = size === 'hero' ? '1400x900' : '900x700';
  return `https://placehold.co/${dims}/111827/f9fafb?text=${encodeURIComponent(title)}`;
};

const parseMinutesFromTime = (time: string): number | null => {
  const values = time.match(/\d+/g)?.map((value) => Number(value)) ?? [];
  if (values.length === 0) return null;
  return values.reduce((sum, current) => sum + current, 0);
};

const inferStepTitle = (step: string, index: number): string => {
  const text = step.toLowerCase();
  if (text.includes('marinate')) return 'Flavor Prep';
  if (text.includes('preheat')) return 'Preheat Setup';
  if (text.includes('chop') || text.includes('slice') || text.includes('dice')) return 'Prep Ingredients';
  if (text.includes('cook') || text.includes('boil') || text.includes('simmer')) return 'Cook the Base';
  if (text.includes('grill') || text.includes('roast') || text.includes('bake')) return 'Main Heat Stage';
  if (text.includes('mix') || text.includes('combine') || text.includes('toss')) return 'Combine and Balance';
  if (text.includes('serve') || text.includes('garnish') || text.includes('top')) return 'Finish and Plate';
  return `Core Step ${index + 1}`;
};

const inferStepCue = (step: string): string => {
  const text = step.toLowerCase();
  if (text.includes('simmer')) return 'Keep heat gentle to avoid reducing too fast.';
  if (text.includes('grill') || text.includes('sear')) return 'Look for light caramelization before flipping.';
  if (text.includes('bake') || text.includes('roast')) return 'Rotate once halfway for even color.';
  if (text.includes('mix') || text.includes('combine') || text.includes('toss')) return 'Mix just until combined to keep texture intact.';
  if (text.includes('rest')) return 'Resting locks moisture and improves bite.';
  return 'Taste and adjust salt or acidity before moving on.';
};

const ingredientPrepNote = (ingredient: string): string => {
  const text = ingredient.toLowerCase();
  if (text.includes('garlic') || text.includes('ginger') || text.includes('onion') || text.includes('shallot')) {
    return 'Prep finely for even flavor release.';
  }
  if (text.includes('chicken') || text.includes('beef') || text.includes('salmon') || text.includes('tofu')) {
    return 'Pat dry before cooking for better browning.';
  }
  if (text.includes('rice') || text.includes('quinoa') || text.includes('pasta') || text.includes('noodle')) {
    return 'Cook to just tender, then finish in sauce if needed.';
  }
  if (text.includes('lemon') || text.includes('lime') || text.includes('vinegar')) {
    return 'Add near the end to keep brightness.';
  }
  return 'Measure before starting to keep the flow smooth.';
};

const getEquipmentList = (recipe: Recipe): string[] => {
  const isBaked = recipe.instructions.some((step) => /bake|roast/i.test(step));
  const isSoupOrStew = recipe.title.toLowerCase().includes('soup') || recipe.instructions.some((step) => /simmer/i.test(step));
  const isGrilled = recipe.instructions.some((step) => /grill/i.test(step));

  const base = ['Chef knife', 'Cutting board', 'Mixing bowl'];
  if (isSoupOrStew) return [...base, 'Heavy pot', 'Ladle'];
  if (isBaked) return [...base, 'Baking tray', 'Oven-safe dish'];
  if (isGrilled) return [...base, 'Grill pan', 'Tongs'];
  return [...base, 'Large skillet', 'Spatula'];
};

export default function RecipeDetails() {
  const { id } = useParams();
  const recipe = RECIPES.find((item) => item.id === id);
  const authorProfile = recipe
    ? AUTHORS.find(
        (author) =>
          author.name.toLowerCase().includes(recipe.author.toLowerCase()) ||
          recipe.author.toLowerCase().includes(author.name.toLowerCase())
      )
    : undefined;

  const totalMinutes = recipe ? parseMinutesFromTime(recipe.time) : null;
  const prepMinutes = totalMinutes ? Math.max(8, Math.round(totalMinutes * 0.35)) : 15;
  const cookMinutes = totalMinutes ? Math.max(10, totalMinutes - prepMinutes) : 20;
  const stepMinutes = recipe ? Math.max(3, Math.round((totalMinutes ?? 30) / recipe.instructions.length)) : 4;

  const protein = recipe ? Math.max(8, Math.round((recipe.calories * 0.2) / 4)) : 0;
  const fat = recipe ? Math.max(6, Math.round((recipe.calories * 0.3) / 9)) : 0;
  const carbs = recipe ? Math.max(12, Math.round((recipe.calories - (protein * 4 + fat * 9)) / 4)) : 0;
  const fiber = recipe ? Math.max(3, Math.round(carbs * 0.12)) : 0;

  const relatedByCategory = recipe
    ? RECIPES.filter((item) => item.id !== recipe.id && item.category === recipe.category)
    : [];
  const relatedByTag = recipe
    ? RECIPES.filter(
        (item) =>
          item.id !== recipe.id &&
          item.tags.some((tag) => recipe.tags.includes(tag)) &&
          !relatedByCategory.some((existing) => existing.id === item.id)
      )
    : [];
  const relatedRecipes = [...relatedByCategory, ...relatedByTag].slice(0, 4);

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const target = event.currentTarget;
    if (target.dataset.fallbackApplied === 'true') return;
    target.dataset.fallbackApplied = 'true';
    target.src = buildFallbackRecipeImage(recipe?.title ?? 'Recipe Hero', 'hero');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    const shareData = {
      title: recipe?.title ?? 'Recipe',
      text: recipe?.description ?? 'Check out this recipe on FoodieVerse',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Continue to clipboard fallback.
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      window.alert('Recipe link copied to clipboard.');
    } catch {
      window.prompt('Copy this link:', window.location.href);
    }
  };

  const handleSave = () => {
    if (!recipe) return;
    const storageKey = 'foodieverse:saved-recipes';
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]') as string[];
    if (!saved.includes(recipe.id)) {
      saved.push(recipe.id);
      localStorage.setItem(storageKey, JSON.stringify(saved));
    }
    window.alert('Recipe saved. You can find it later in your saved list.');
  };

  if (!recipe) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-4xl font-display font-bold mb-4">Recipe Not Found</h1>
        <Link to="/recipes" className="text-primary font-bold">Back to Recipes</Link>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <section className="relative overflow-hidden bg-dark">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="block w-full object-cover"
          style={{ aspectRatio: '16/9', maxHeight: '90vh', minHeight: '420px' }}
          referrerPolicy="no-referrer"
          loading="eager"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/55 to-dark/30"></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center">
            <span className="mb-4 inline-block rounded-full bg-primary px-6 py-2 text-xs font-bold uppercase tracking-widest text-white">
              {recipe.category}
            </span>
            <h1 className="mx-auto max-w-4xl text-4xl font-display font-bold text-white md:text-6xl">
              {recipe.title}
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-white/85 md:text-xl">
              {recipe.description}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-white/95">
              <div className="inline-flex items-center rounded-full bg-white/15 px-4 py-2 backdrop-blur-sm">
                <User size={16} className="mr-2 text-primary" /> {recipe.author}
              </div>
              <div className="inline-flex items-center rounded-full bg-white/15 px-4 py-2 backdrop-blur-sm">
                <Clock size={16} className="mr-2 text-primary" /> {recipe.time}
              </div>
              <div className="inline-flex items-center rounded-full bg-white/15 px-4 py-2 backdrop-blur-sm">
                <BarChart size={16} className="mr-2 text-primary" /> {recipe.difficulty}
              </div>
              <div className="inline-flex items-center rounded-full bg-white/15 px-4 py-2 backdrop-blur-sm">
                <Flame size={16} className="mr-2 text-primary" /> {recipe.calories} kcal
              </div>
              <div className="inline-flex items-center rounded-full bg-white/15 px-4 py-2 backdrop-blur-sm">
                {recipe.servings} servings
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                onClick={handlePrint}
                className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-6 py-2 font-bold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-dark"
              >
                <Printer size={16} className="mr-2" /> Print
              </button>
              <button
                onClick={handleShare}
                className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-6 py-2 font-bold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-dark"
              >
                <Share2 size={16} className="mr-2" /> Share
              </button>
              <button
                onClick={handleSave}
                className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-6 py-2 font-bold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-dark"
              >
                <Bookmark size={16} className="mr-2" /> Save
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-fafafa py-16 dark:bg-[#121212]">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div className="space-y-10">
              <div className="rounded border border-primary/20 bg-white p-7 shadow-sm dark:border-primary/30 dark:bg-dark">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">Exact Recipe View</p>
                <p className="mt-3 text-gray-600 dark:text-gray-300">
                  This page is tailored to <span className="font-bold">{recipe.title}</span> with ingredients, detailed method, timing, and serving guidance for <span className="font-bold">{recipe.servings} serving{recipe.servings > 1 ? 's' : ''}</span>.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <div className="rounded border border-gray-100 bg-white p-5 dark:border-gray-800 dark:bg-dark">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Prep</p>
                  <p className="mt-2 text-xl font-display font-bold text-dark dark:text-white">{prepMinutes} min</p>
                </div>
                <div className="rounded border border-gray-100 bg-white p-5 dark:border-gray-800 dark:bg-dark">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Cook</p>
                  <p className="mt-2 text-xl font-display font-bold text-dark dark:text-white">{cookMinutes} min</p>
                </div>
                <div className="rounded border border-gray-100 bg-white p-5 dark:border-gray-800 dark:bg-dark">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Difficulty</p>
                  <p className="mt-2 text-xl font-display font-bold text-dark dark:text-white">{recipe.difficulty}</p>
                </div>
                <div className="rounded border border-gray-100 bg-white p-5 dark:border-gray-800 dark:bg-dark">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Servings</p>
                  <p className="mt-2 text-xl font-display font-bold text-dark dark:text-white">{recipe.servings}</p>
                </div>
              </div>

              <div className="rounded border border-gray-100 bg-white p-8 dark:border-gray-800 dark:bg-dark">
                <h2 className="mb-6 text-3xl font-display font-bold text-dark dark:text-white">Before You Start</h2>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <p className="mb-3 text-sm font-bold uppercase tracking-widest text-gray-400">Equipment</p>
                    <div className="flex flex-wrap gap-2">
                      {getEquipmentList(recipe).map((tool) => (
                        <span key={tool} className="rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 dark:border-gray-700 dark:text-gray-300">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-3 text-sm font-bold uppercase tracking-widest text-gray-400">Flavor Direction</p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Built around {recipe.tags.slice(0, 2).join(' and ').toLowerCase()} notes, this recipe is best when you taste and adjust seasoning in the final stage.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded border border-gray-100 bg-white p-8 dark:border-gray-800 dark:bg-dark">
                <h2 className="mb-6 text-3xl font-display font-bold text-dark dark:text-white">Ingredients for {recipe.servings} Serving{recipe.servings > 1 ? 's' : ''}</h2>
                <div className="grid gap-3 md:grid-cols-2">
                  {recipe.ingredients.map((item) => (
                    <div key={item} className="rounded border border-gray-100 bg-fafafa p-4 dark:border-gray-800 dark:bg-[#181818]">
                      <p className="font-semibold text-dark dark:text-white">{item}</p>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{ingredientPrepNote(item)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded border border-gray-100 bg-white p-8 dark:border-gray-800 dark:bg-dark">
                <h2 className="mb-6 text-3xl font-display font-bold text-dark dark:text-white">Detailed Method</h2>
                <div className="space-y-5">
                  {recipe.instructions.map((step, index) => (
                    <div key={index} className="rounded border border-gray-100 bg-fafafa p-5 dark:border-gray-800 dark:bg-[#181818]">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <div className="flex items-center">
                          <div className="mr-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-white">
                            {index + 1}
                          </div>
                          <p className="text-lg font-display font-bold text-dark dark:text-white">{inferStepTitle(step, index)}</p>
                        </div>
                        <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">
                          ~{stepMinutes} min
                        </span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300">{step}</p>
                      <div className="mt-3 rounded bg-white px-4 py-3 text-sm text-gray-600 dark:bg-dark dark:text-gray-300">
                        <span className="font-bold text-primary">Chef cue:</span> {inferStepCue(step)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {relatedRecipes.length > 0 && (
                <div>
                  <h2 className="mb-6 text-3xl font-display font-bold text-dark dark:text-white">Related Recipes</h2>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {relatedRecipes.map((item) => (
                      <RecipeCard key={item.id} recipe={item} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded border border-gray-100 bg-white p-8 dark:border-gray-800 dark:bg-dark">
                <h3 className="mb-5 text-2xl font-display font-bold text-dark dark:text-white">Nutrition Snapshot</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-200 pb-2 dark:border-gray-700">
                    <span className="text-gray-500 dark:text-gray-400">Calories</span>
                    <span className="font-bold text-dark dark:text-white">{recipe.calories} kcal</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-gray-200 pb-2 dark:border-gray-700">
                    <span className="text-gray-500 dark:text-gray-400">Protein</span>
                    <span className="font-bold text-dark dark:text-white">{protein}g</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-gray-200 pb-2 dark:border-gray-700">
                    <span className="text-gray-500 dark:text-gray-400">Fat</span>
                    <span className="font-bold text-dark dark:text-white">{fat}g</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-gray-200 pb-2 dark:border-gray-700">
                    <span className="text-gray-500 dark:text-gray-400">Carbs</span>
                    <span className="font-bold text-dark dark:text-white">{carbs}g</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 dark:text-gray-400">Fiber</span>
                    <span className="font-bold text-dark dark:text-white">{fiber}g</span>
                  </div>
                </div>
              </div>

              <div className="rounded border border-gray-100 bg-white p-8 text-center shadow-sm dark:border-gray-800 dark:bg-dark">
                <img
                  src={authorProfile?.image || buildFallbackRecipeImage(recipe.author, 'card')}
                  alt={recipe.author}
                  className="mx-auto mb-4 h-24 w-24 rounded-full border-4 border-primary/20 object-cover"
                  referrerPolicy="no-referrer"
                  onError={(event) => {
                    const target = event.currentTarget;
                    if (target.dataset.fallbackApplied === 'true') return;
                    target.dataset.fallbackApplied = 'true';
                    target.src = buildFallbackRecipeImage(recipe.author, 'card');
                  }}
                />
                <h4 className="mb-1 text-xl font-display font-bold text-dark dark:text-white">{recipe.author}</h4>
                <p className="mb-4 text-sm font-bold uppercase tracking-widest text-primary">{authorProfile?.role || 'Recipe Author'}</p>
                <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">{authorProfile?.bio || 'Professional chef sharing practical and flavor-first home recipes.'}</p>
                <Link
                  to="/authors"
                  className="inline-flex w-full justify-center rounded-full border-2 border-dark px-6 py-2 font-bold text-dark transition-all hover:bg-dark hover:text-white dark:border-gray-700 dark:text-white dark:hover:bg-primary"
                >
                  View Profile
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}

