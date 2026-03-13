import { useState } from 'react';
import { X, Twitter, Linkedin, Instagram, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Platform } from '@/hooks/usePosts';
import { cn } from '@/lib/utils';

const platforms = [
  { id: 'twitter' as Platform, icon: Twitter, label: 'Twitter', color: 'hover:border-[#1DA1F2] hover:text-[#1DA1F2]' },
  { id: 'linkedin' as Platform, icon: Linkedin, label: 'LinkedIn', color: 'hover:border-[#0A66C2] hover:text-[#0A66C2]' },
  { id: 'instagram' as Platform, icon: Instagram, label: 'Instagram', color: 'hover:border-[#E4405F] hover:text-[#E4405F]' },
];

const aiSuggestions: Record<Platform, string> = {
  twitter: '🚀 Exciting news! We just launched something amazing that will transform how you work. Check it out and let us know what you think! #Innovation #Tech #Launch',
  linkedin: 'I am thrilled to share that our team has achieved a significant milestone. After months of dedicated work, we have developed a solution that addresses a critical industry challenge. This represents our commitment to innovation and excellence in our field.',
  instagram: '✨ New drop alert! 🎉 We have been working on something special just for you! Swipe to see the magic ➡️ Double tap if you are excited! 💜 #NewLaunch #Excited #ComingSoon',
};

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (content: string, platform: Platform, isAiGenerated: boolean) => void;
}

export function CreatePostModal({ isOpen, onClose, onSubmit }: CreatePostModalProps) {
  const [platform, setPlatform] = useState<Platform>('twitter');
  const [content, setContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAiGenerated, setIsAiGenerated] = useState(false);

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    // Simulate AI generation delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setContent(aiSuggestions[platform]);
    setIsAiGenerated(true);
    setIsGenerating(false);
  };

  const handleSubmit = () => {
    if (content.trim()) {
      onSubmit(content, platform, isAiGenerated);
      setContent('');
      setPlatform('twitter');
      setIsAiGenerated(false);
      onClose();
    }
  };

  const handleContentChange = (value: string) => {
    setContent(value);
    if (isAiGenerated) setIsAiGenerated(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-card rounded-2xl shadow-2xl w-full max-w-lg animate-scale-in border border-border">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold">Create New Post</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Platform Selection */}
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-3 block">
              Select Platform
            </label>
            <div className="grid grid-cols-3 gap-3">
              {platforms.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPlatform(p.id)}
                  className={cn(
                    'flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200',
                    platform === p.id
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border text-muted-foreground ' + p.color
                  )}
                >
                  <p.icon className="w-6 h-6" />
                  <span className="text-sm font-medium">{p.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content Input */}
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-3 block">
              Post Content
            </label>
            <textarea
              value={content}
              onChange={(e) => handleContentChange(e.target.value)}
              placeholder={`Write your ${platform} post here...`}
              className="w-full h-32 p-4 rounded-xl border border-border bg-background resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          {/* AI Generate Button */}
          <Button
            variant="gradientSecondary"
            className="w-full"
            onClick={handleGenerateAI}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate with AI
              </>
            )}
          </Button>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="gradient"
            onClick={handleSubmit}
            disabled={!content.trim()}
          >
            Create Post
          </Button>
        </div>
      </div>
    </div>
  );
}
