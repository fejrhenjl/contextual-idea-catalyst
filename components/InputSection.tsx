import React, { useState, useRef } from 'react';
import { Camera, Upload, Sparkles, X } from 'lucide-react';

interface InputSectionProps {
  onAnalyze: (image: File, goal: string) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onAnalyze, isLoading }) => {
  const [goal, setGoal] = useState('');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedImage(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedImage && goal.trim()) {
      onAnalyze(selectedImage, goal);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-2xl p-6 md:p-8 shadow-2xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Step 1: Visual Context */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300 uppercase tracking-wider">
            1. Capture Context (Environment)
          </label>
          
          {!previewUrl ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="group relative border-2 border-dashed border-gray-600 hover:border-indigo-500 rounded-xl h-48 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-gray-700/30"
            >
              <div className="bg-gray-700 p-4 rounded-full mb-3 group-hover:scale-110 transition-transform">
                <Camera className="w-8 h-8 text-indigo-400" />
              </div>
              <p className="text-gray-400 font-medium group-hover:text-indigo-300">
                Click to upload or take a photo
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Your desk, a pile of scrap, a room, etc.
              </p>
            </div>
          ) : (
            <div className="relative rounded-xl overflow-hidden h-64 bg-black group">
               <img 
                 src={previewUrl} 
                 alt="Context" 
                 className="w-full h-full object-contain"
               />
               <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute top-2 right-2 bg-black/60 hover:bg-red-500/80 p-2 rounded-full text-white transition-colors backdrop-blur-sm"
               >
                 <X className="w-5 h-5" />
               </button>
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*"
          />
        </div>

        {/* Step 2: Goal */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300 uppercase tracking-wider">
            2. Define Goal / Constraint
          </label>
          <div className="relative">
            <textarea
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g., 'I need a name for a coffee shop', 'Build a toy for my cat', 'Make something useful in 30 minutes'"
              className="w-full bg-gray-900/50 border border-gray-600 rounded-xl p-4 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none h-28"
            />
          </div>
        </div>

        {/* Action */}
        <button
          type="submit"
          disabled={!selectedImage || !goal.trim() || isLoading}
          className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 
            ${(!selectedImage || !goal.trim() || isLoading) 
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transform hover:-translate-y-0.5'
            }`}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Catalyzing Ideas...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Ideas
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputSection;