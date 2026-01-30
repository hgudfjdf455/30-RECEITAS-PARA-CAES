
import React, { useState } from 'react';
import { generatePetRecipe } from '../services/geminiService';

const AIChef: React.FC = () => {
  const [petType, setPetType] = useState('Cachorro');
  const [ingredients, setIngredients] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedRecipe, setGeneratedRecipe] = useState<any>(null);

  const handleGenerate = async () => {
    if (!ingredients) return;
    setLoading(true);
    try {
      const recipe = await generatePetRecipe(petType, ingredients);
      setGeneratedRecipe(recipe);
    } catch (error) {
      console.error(error);
      alert("Erro ao gerar receita. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai-chef" className="bg-emerald-900 rounded-3xl p-8 lg:p-12 text-white shadow-2xl relative overflow-hidden">
      <div className="relative z-10 max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Chef IA Particular 👨‍🍳</h2>
        <p className="text-emerald-100 text-center mb-8 font-normal">
          Diga o que você tem na geladeira e nossa IA cria uma receita saudável exclusiva para o seu pet.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-emerald-200 uppercase tracking-tighter">Tipo de Pet</label>
            <select 
              value={petType}
              onChange={(e) => setPetType(e.target.value)}
              className="bg-emerald-800/50 border border-emerald-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 font-normal"
            >
              <option value="Cachorro">Cachorro 🐶</option>
              <option value="Gato">Gato 🐱</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-emerald-200 uppercase tracking-tighter">Ingredientes</label>
            <input 
              type="text"
              placeholder="Ex: Frango, Batata Doce..."
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              className="bg-emerald-800/50 border border-emerald-700 rounded-xl px-4 py-3 text-white placeholder-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 font-normal"
            />
          </div>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={loading || !ingredients}
          className="w-full bg-white text-emerald-900 font-bold py-4 rounded-xl hover:bg-emerald-50 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-emerald-900"></div>
              Cozinhando Ideias...
            </>
          ) : (
            "Gerar Receita Personalizada"
          )}
        </button>

        {generatedRecipe && (
          <div className="mt-12 bg-white text-slate-800 rounded-2xl p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">✨</span>
              <h3 className="text-2xl font-bold text-emerald-700">{generatedRecipe.name}</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                  🥗 Ingredientes
                </h4>
                <ul className="list-disc list-inside text-slate-600 space-y-1 font-normal">
                  {generatedRecipe.ingredients.map((ing: string, i: number) => (
                    <li key={i}>{ing}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                  📝 Modo de Preparo
                </h4>
                <ol className="list-decimal list-inside text-slate-600 space-y-1 font-normal">
                  {generatedRecipe.instructions.map((inst: string, i: number) => (
                    <li key={i}>{inst}</li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
              <p className="text-emerald-800 font-bold">💡 Benefício: <span className="font-normal">{generatedRecipe.benefit}</span></p>
              {generatedRecipe.warning && (
                <p className="text-amber-700 text-xs mt-2 font-bold uppercase">⚠️ Atenção: {generatedRecipe.warning}</p>
              )}
            </div>
          </div>
        )}
      </div>
      
      <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-emerald-800/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-12 -mb-12 w-48 h-48 bg-emerald-800/30 rounded-full blur-3xl"></div>
    </div>
  );
};

export default AIChef;
