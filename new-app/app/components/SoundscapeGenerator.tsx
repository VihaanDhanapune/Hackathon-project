'use client';

import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, RotateCcw } from 'lucide-react';

interface Theme {
  background: string;
  foreground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  card: string;
  cardForeground: string;
  border: string;
  inputBackground: string;
  ring: string;
}

interface Preset {
  keyword: string;
  description: string;
  imageUrl: string;
  theme: Theme;
}

const presets: Preset[] = [
  {
    keyword: "rain",
    description: "Gentle rainfall on leaves",
    imageUrl: "https://images.unsplash.com/photo-1690198054251-8ffcdf2772b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyYWluJTIwZHJvcHMlMjB3aW5kb3d8ZW58MXx8fHwxNzU2NDk0NjgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    theme: {
      background: "#f0f4f8",
      foreground: "#2d3748",
      primary: "#4a90e2",
      primaryForeground: "#ffffff",
      secondary: "#e2e8f0",
      secondaryForeground: "#4a5568",
      muted: "#f7fafc",
      mutedForeground: "#718096",
      accent: "#bee3f8",
      accentForeground: "#2a4365",
      card: "rgba(255, 255, 255, 0.9)",
      cardForeground: "#2d3748",
      border: "rgba(74, 144, 226, 0.15)",
      inputBackground: "rgba(240, 244, 248, 0.8)",
      ring: "rgba(74, 144, 226, 0.3)"
    }
  },
  {
    keyword: "forest",
    description: "Birds chirping in the woods",
    imageUrl: "https://images.unsplash.com/photo-1720678872967-ec6957b8b44d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMGdyZWVuJTIwZm9yZXN0JTIwc29mdHxlbnwxfHx8fDE3NTY1NjIxODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    theme: {
      background: "#f0f6f0",
      foreground: "#1a2e1a",
      primary: "#38a169",
      primaryForeground: "#ffffff",
      secondary: "#e6f7e6",
      secondaryForeground: "#2d5a2d",
      muted: "#f7fdf7",
      mutedForeground: "#68d391",
      accent: "#c6f6d5",
      accentForeground: "#22543d",
      card: "rgba(255, 255, 255, 0.9)",
      cardForeground: "#1a2e1a",
      border: "rgba(56, 161, 105, 0.15)",
      inputBackground: "rgba(240, 246, 240, 0.8)",
      ring: "rgba(56, 161, 105, 0.3)"
    }
  },
  {
    keyword: "cafe",
    description: "Cozy coffee shop ambiance",
    imageUrl: "https://images.unsplash.com/photo-1708461646032-5743c250ac77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxjb3p5JTIwY2FmZSUyMGludGVyaW9yfGVufDF8fHx8MTc1NjUyMzU4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    theme: {
      background: "#faf5f0",
      foreground: "#3c2415",
      primary: "#d69e2e",
      primaryForeground: "#ffffff",
      secondary: "#fed7aa",
      secondaryForeground: "#7c2d12",
      muted: "#fef7ed",
      mutedForeground: "#a0690d",
      accent: "#fde68a",
      accentForeground: "#92400e",
      card: "rgba(255, 255, 255, 0.9)",
      cardForeground: "#3c2415",
      border: "rgba(214, 158, 46, 0.15)",
      inputBackground: "rgba(250, 245, 240, 0.8)",
      ring: "rgba(214, 158, 46, 0.3)"
    }
  },
  {
    keyword: "zen garden",
    description: "Peaceful meditation space",
    imageUrl: "https://images.unsplash.com/photo-1707323747791-407f6fc030a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6ZW4lMjBnYXJkZW4lMjBwZWFjZWZ1bCUyMG1lZGl0YXRpb258ZW58MXx8fHwxNzU2NDkyMTAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    theme: {
      background: "#f8f6f0",
      foreground: "#44403c",
      primary: "#a3a3a3",
      primaryForeground: "#ffffff",
      secondary: "#f5f5f4",
      secondaryForeground: "#57534e",
      muted: "#fafaf9",
      mutedForeground: "#78716c",
      accent: "#e7e5e4",
      accentForeground: "#44403c",
      card: "rgba(255, 255, 255, 0.9)",
      cardForeground: "#44403c",
      border: "rgba(163, 163, 163, 0.15)",
      inputBackground: "rgba(248, 246, 240, 0.8)",
      ring: "rgba(163, 163, 163, 0.3)"
    }
  }
];

const defaultTheme: Theme = {
  background: "#f8faf9",
  foreground: "#2d4a3d",
  primary: "#6b8e7f",
  primaryForeground: "#f8faf9",
  secondary: "#e8ede8",
  secondaryForeground: "#4a5d52",
  muted: "#f1f5f1",
  mutedForeground: "#6a7b6f",
  accent: "#d4e0d4",
  accentForeground: "#3d5547",
  card: "rgba(255, 255, 255, 0.85)",
  cardForeground: "#2d4a3d",
  border: "rgba(107, 142, 127, 0.15)",
  inputBackground: "rgba(248, 250, 249, 0.8)",
  ring: "rgba(107, 142, 127, 0.3)"
};

const aiCustomTheme: Theme = {
  background: "#f0f2ff",
  foreground: "#2a2d47",
  primary: "#6b73ff",
  primaryForeground: "#ffffff",
  secondary: "#e8eaff",
  secondaryForeground: "#4a4d6b",
  muted: "#f5f6ff",
  mutedForeground: "#7378a3",
  accent: "#d1d5ff",
  accentForeground: "#3a3f5c",
  card: "rgba(255, 255, 255, 0.9)",
  cardForeground: "#2a2d47",
  border: "rgba(107, 115, 255, 0.15)",
  inputBackground: "rgba(240, 242, 255, 0.8)",
  ring: "rgba(107, 115, 255, 0.3)"
};

// UI Components
const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'default' | 'outline' | 'ghost';
    size?: 'sm' | 'lg' | 'default';
  }
>(({ className = '', variant = 'default', size = 'default', ...props }, ref) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background';
  
  const variants = {
    default: 'bg-primary text-primary-foreground hover:bg-primary/90',
    outline: 'border border-input hover:bg-accent hover:text-accent-foreground',
    ghost: 'hover:bg-accent hover:text-accent-foreground'
  };
  
  const sizes = {
    default: 'h-10 py-2 px-4',
    sm: 'h-9 px-3 rounded-md',
    lg: 'h-11 px-8 rounded-md'
  };
  
  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      ref={ref}
      {...props}
    />
  );
});

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className = '', ...props }, ref) => {
  return (
    <input
      className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 ring-offset-background file:border-0 file:bg-transparent placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      ref={ref}
      {...props}
    />
  );
});

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = '', ...props }, ref) => (
  <div
    ref={ref}
    className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className}`}
    {...props}
  />
));

const Badge = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: 'default' | 'secondary';
  }
>(({ className = '', variant = 'default', ...props }, ref) => {
  const variants = {
    default: 'bg-primary hover:bg-primary/80 text-primary-foreground',
    secondary: 'bg-secondary hover:bg-secondary/80 text-secondary-foreground'
  };
  
  return (
    <div
      ref={ref}
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${variants[variant]} ${className}`}
      {...props}
    />
  );
});

const ImageWithFallback = ({ src, alt, className = '', ...props }: {
  src: string;
  alt: string;
  className?: string;
  [key: string]: any;
}) => {
  const [imageSrc, setImageSrc] = useState(src);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageSrc(src);
    setImageError(false);
  }, [src]);

  const handleError = () => {
    if (!imageError) {
      setImageError(true);
      setImageSrc('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiBmaWxsPSIjZjNmNGY2Ii8+CjxwYXRoIGQ9Im0xNSAxM0wxOSA5bTAtNHY0aDRtLTQgMGwtNCA0LTUtNS02IDZIM3YxM2gxOHYtOSIgc3Ryb2tlPSIjOWNhM2FmIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K');
    }
  };

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      onError={handleError}
      {...props}
    />
  );
};

export default function SoundscapeGenerator() {
  const [inputValue, setInputValue] = useState('');
  const [currentSoundscape, setCurrentSoundscape] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<Theme>(defaultTheme);
  const [currentBackgroundImage, setCurrentBackgroundImage] = useState("https://images.unsplash.com/photo-1675445140563-591255115446?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwbW9ybmluZyUyMGxpZ2h0JTIwbmF0dXJlfGVufDF8fHx8MTc1NjU2MjE3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral");
  const [isCustomGeneration, setIsCustomGeneration] = useState(false);

  // Function to apply theme to CSS variables
  const applyTheme = (theme: Theme) => {
    const root = document.documentElement;
    root.style.setProperty('--background', theme.background);
    root.style.setProperty('--foreground', theme.foreground);
    root.style.setProperty('--primary', theme.primary);
    root.style.setProperty('--primary-foreground', theme.primaryForeground);
    root.style.setProperty('--secondary', theme.secondary);
    root.style.setProperty('--secondary-foreground', theme.secondaryForeground);
    root.style.setProperty('--muted', theme.muted);
    root.style.setProperty('--muted-foreground', theme.mutedForeground);
    root.style.setProperty('--accent', theme.accent);
    root.style.setProperty('--accent-foreground', theme.accentForeground);
    root.style.setProperty('--card', theme.card);
    root.style.setProperty('--card-foreground', theme.cardForeground);
    root.style.setProperty('--border', theme.border);
    root.style.setProperty('--input-background', theme.inputBackground);
    root.style.setProperty('--ring', theme.ring);
  };

  // Apply theme when component mounts
  useEffect(() => {
    applyTheme(currentTheme);
  }, [currentTheme]);

  const handleGenerate = async (keyword: string) => {
    setIsGenerating(true);
    setCurrentSoundscape(null);
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setCurrentSoundscape(keyword);
    setIsPlaying(true);
    setIsGenerating(false);
  };

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      const keyword = inputValue.trim().toLowerCase();
      
      // Check if it matches any preset
      const matchingPreset = presets.find(p => p.keyword.toLowerCase() === keyword);
      
      if (matchingPreset) {
        // Use preset theme
        setCurrentTheme(matchingPreset.theme);
        setCurrentBackgroundImage(matchingPreset.imageUrl);
        applyTheme(matchingPreset.theme);
        setIsCustomGeneration(false);
      } else {
        // Use custom AI theme for original prompts
        setCurrentTheme(aiCustomTheme);
        setCurrentBackgroundImage("https://images.unsplash.com/photo-1711995364023-d8b985bc50cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtaWMlMjBzdGFycyUyMG5lYnVsYSUyMHBlYWNlZnVsfGVufDF8fHx8MTc1NjU2Mjc2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral");
        applyTheme(aiCustomTheme);
        setIsCustomGeneration(true);
      }
      
      handleGenerate(inputValue.trim());
    }
  };

  const handlePresetClick = (keyword: string) => {
    setInputValue(keyword);
    
    // Find the preset and apply its theme
    const preset = presets.find(p => p.keyword === keyword);
    if (preset) {
      setCurrentTheme(preset.theme);
      setCurrentBackgroundImage(preset.imageUrl);
      applyTheme(preset.theme);
      setIsCustomGeneration(false);
    }
    
    handleGenerate(keyword);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const regenerate = () => {
    if (currentSoundscape) {
      handleGenerate(currentSoundscape);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <ImageWithFallback 
          src={currentBackgroundImage}
          alt="Dynamic background"
          className={`w-full h-full object-cover transition-all duration-1000 ${
            isCustomGeneration ? 'opacity-40' : 'opacity-30'
          }`}
        />
        <div 
          className="absolute inset-0 transition-all duration-1000"
          style={{
            background: isCustomGeneration 
              ? 'linear-gradient(135deg, rgba(240, 242, 255, 0.92), rgba(245, 246, 255, 0.88), rgba(240, 242, 255, 0.92))'
              : `linear-gradient(135deg, var(--background, #f8faf9)94, var(--background, #f8faf9)90, var(--background, #f8faf9)94)`
          }}
        ></div>
        {/* Subtle animated overlay for AI custom generations */}
        {isCustomGeneration && (
          <div className="absolute inset-0 opacity-20">
            <div 
              className="absolute inset-0 animate-pulse"
              style={{
                background: 'radial-gradient(circle at 20% 50%, rgba(107, 115, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(209, 213, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 40% 80%, rgba(232, 234, 255, 0.1) 0%, transparent 50%)',
                animationDuration: '4s'
              }}
            ></div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <h1 className="bg-gradient-to-r from-primary via-accent-foreground to-primary bg-clip-text text-transparent text-6xl font-bold tracking-wide transition-all duration-1000">
              Soundscape Generator
            </h1>
            {currentSoundscape && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setCurrentTheme(defaultTheme);
                  setCurrentBackgroundImage("https://images.unsplash.com/photo-1675445140563-591255115446?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwbW9ybmluZyUyMGxpZ2h0JTIwbmF0dXJlfGVufDF8fHx8MTc1NjU2MjE3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral");
                  setCurrentSoundscape(null);
                  setIsPlaying(false);
                  setIsCustomGeneration(false);
                  applyTheme(defaultTheme);
                }}
                className="opacity-70 hover:opacity-100 transition-all duration-300 text-muted-foreground hover:text-foreground"
              >
                Reset Theme
              </Button>
            )}
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed transition-colors duration-1000">
            Create your perfect sanctuary of sound. Simply describe the environment you seek, and let our AI craft a personalized soundscape that brings instant peace to your mind.
          </p>
        </div>

        {/* Main Input */}
        <Card className="p-10 mb-10 backdrop-blur-md bg-card/90 border-border/30 shadow-lg shadow-primary/5">
          <form onSubmit={handleInputSubmit} className="space-y-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="Describe your peaceful escape... (e.g., 'thunderstorm over mountains', 'library with distant jazz', 'campfire under stars')"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="h-16 text-lg px-8 bg-input-background/70 border-border/30 focus:border-primary/40 rounded-xl transition-all duration-1000 focus:ring-2 focus:ring-primary/20 focus:shadow-lg focus:shadow-primary/10"
                disabled={isGenerating}
              />
            </div>
            <div className="flex justify-center">
              <Button 
                type="submit" 
                size="lg" 
                disabled={!inputValue.trim() || isGenerating}
                className="px-10 h-14 rounded-xl bg-gradient-to-r from-primary to-accent-foreground hover:from-primary/90 hover:to-accent-foreground/90 transition-all duration-1000 shadow-lg hover:shadow-2xl hover:shadow-primary/30 hover:scale-105"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary-foreground border-t-transparent mr-3"></div>
                    Creating your sanctuary...
                  </>
                ) : (
                  'Create Peaceful Soundscape'
                )}
              </Button>
            </div>
          </form>
        </Card>

        {/* Preset Suggestions */}
        <div className="mb-10">
          <h3 className="mb-6 text-center text-muted-foreground">Or choose from these tranquil environments</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {presets.map((preset) => (
              <Card 
                key={preset.keyword}
                className="relative overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20 group border-border/20 bg-card/85 backdrop-blur-md rounded-xl hover:ring-2 hover:ring-primary/30 hover:ring-offset-2 hover:ring-offset-background/50"
                onClick={() => handlePresetClick(preset.keyword)}
                style={{
                  boxShadow: currentSoundscape === preset.keyword 
                    ? `0 0 30px ${preset.theme.primary}40, 0 0 60px ${preset.theme.primary}20` 
                    : undefined
                }}
              >
                <div className="aspect-square relative">
                  <ImageWithFallback 
                    src={preset.imageUrl}
                    alt={preset.keyword}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent group-hover:from-black/40 group-hover:via-black/15 transition-all duration-500"
                    style={{
                      background: currentSoundscape === preset.keyword 
                        ? `linear-gradient(to top, ${preset.theme.primary}40, ${preset.theme.primary}10, transparent)`
                        : undefined
                    }}
                  ></div>
                  {/* Glow effect overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div 
                      className="absolute inset-0 rounded-xl"
                      style={{
                        background: `radial-gradient(circle at center, ${preset.theme.primary}15, transparent 70%)`
                      }}
                    ></div>
                  </div>
                  <div className="absolute inset-0 p-5 flex flex-col justify-end">
                    <Badge 
                      variant="secondary" 
                      className="mb-3 self-start bg-white/95 text-foreground/80 border-0 rounded-lg transition-all duration-300 group-hover:bg-white group-hover:shadow-lg"
                      style={{
                        backgroundColor: currentSoundscape === preset.keyword ? preset.theme.primary : undefined,
                        color: currentSoundscape === preset.keyword ? preset.theme.primaryForeground : undefined
                      }}
                    >
                      {preset.keyword}
                    </Badge>
                    <p className="text-white text-sm leading-relaxed group-hover:text-white/90 transition-colors duration-300">{preset.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Currently Playing */}
        {currentSoundscape && (
          <Card className="p-8 backdrop-blur-md bg-card/90 border-border/20 shadow-lg shadow-primary/5 rounded-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div 
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 via-accent/20 to-secondary/30 flex items-center justify-center shadow-inner relative"
                  style={{
                    background: isCustomGeneration 
                      ? 'linear-gradient(135deg, rgba(107, 115, 255, 0.3), rgba(209, 213, 255, 0.2), rgba(232, 234, 255, 0.3))'
                      : undefined
                  }}
                >
                  <Volume2 className="w-8 h-8 text-primary" />
                  {isCustomGeneration && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1 flex items-center gap-2">
                    {isCustomGeneration ? "AI-Crafted Sanctuary" : "Your Peaceful Space"}
                    {isCustomGeneration && (
                      <Badge variant="secondary" className="text-xs bg-gradient-to-r from-primary/20 to-accent/20 border-primary/30">
                        Custom
                      </Badge>
                    )}
                  </h4>
                  <p className="text-muted-foreground capitalize">{currentSoundscape} soundscape</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={regenerate}
                  disabled={isGenerating}
                  className="border-border/30 hover:border-primary/30 hover:bg-primary/5 rounded-lg transition-all duration-300"
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
                <Button
                  variant={isPlaying ? "default" : "outline"}
                  size="sm"
                  onClick={togglePlayPause}
                  className={isPlaying ? "bg-gradient-to-r from-primary to-accent-foreground shadow-lg" : "border-border/30 hover:border-primary/30 hover:bg-primary/5 rounded-lg"}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
              </div>
            </div>
            
            {isPlaying && (
              <div className="mt-6 flex items-center space-x-3">
                <div className="flex space-x-1.5">
                  {[...Array(16)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-1.5 rounded-full animate-pulse ${
                        isCustomGeneration 
                          ? 'bg-gradient-to-t from-primary/90 via-accent/60 to-primary/30' 
                          : 'bg-gradient-to-t from-primary/80 to-primary/40'
                      }`}
                      style={{
                        height: `${Math.random() * 24 + 6}px`,
                        animationDelay: `${i * 0.15}s`,
                        animationDuration: `${Math.random() * 0.8 + 0.7}s`,
                        boxShadow: isCustomGeneration ? `0 0 4px var(--primary)` : undefined
                      }}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground ml-4">
                  {isCustomGeneration ? "AI weaving sonic dreams" : "Gentle waves of tranquility"}
                </span>
              </div>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}