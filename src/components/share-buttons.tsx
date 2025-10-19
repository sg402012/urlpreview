import { Button } from '@/components/ui/button';
import { Twitter, Facebook, Linkedin, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { UrlMetadata } from '@/types/metadata';

interface ShareButtonsProps {
  metadata: UrlMetadata;
}

export function ShareButtons({ metadata }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const { title, description, url } = metadata;

  const shareUrls = {
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
  };

  const handleShare = (platform: keyof typeof shareUrls) => {
    window.open(shareUrls[platform], '_blank', 'width=600,height=400');
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy URL:', error);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex items-center justify-center gap-3 p-6 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-100 shadow-sm">
        <span className="text-sm font-semibold text-gray-700 mr-3">Share:</span>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleShare('twitter')}
          className="hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-all duration-200 border-gray-200 bg-white/80"
        >
          <Twitter className="w-4 h-4 mr-2" />
          Twitter
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleShare('facebook')}
          className="hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-all duration-200 border-gray-200 bg-white/80"
        >
          <Facebook className="w-4 h-4 mr-2" />
          Facebook
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleShare('linkedin')}
          className="hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-all duration-200 border-gray-200 bg-white/80"
        >
          <Linkedin className="w-4 h-4 mr-2" />
          LinkedIn
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopyUrl}
          className="hover:bg-green-50 hover:border-green-300 hover:text-green-600 transition-all duration-200 border-gray-200 bg-white/80"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 mr-2" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              Copy URL
            </>
          )}
        </Button>
      </div>
    </div>
  );
}