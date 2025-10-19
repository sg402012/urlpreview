import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Link as LinkIcon, X } from 'lucide-react';
import { isValidUrl } from '@/lib/metadata';

interface UrlInputProps {
  onGenerate: (url: string) => void;
  onClear: () => void;
  loading: boolean;
}

export function UrlInput({ onGenerate, onClear, loading }: UrlInputProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }
    
    if (!isValidUrl(url)) {
      setError('Please enter a valid URL');
      return;
    }
    
    setError('');
    onGenerate(url);
  };

  const handleClear = () => {
    setUrl('');
    setError('');
    onClear();
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUrl(e.target.value);
    if (error) setError('');
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <form onSubmit={handleSubmit} className="flex gap-3">
        <div className="flex-1 relative">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
            <LinkIcon className="h-4 w-4" />
          </div>
          <Input
            type="url"
            placeholder="Enter URL to generate preview..."
            value={url}
            onChange={handleUrlChange}
            className="pl-10 h-12 text-base"
            disabled={loading}
          />
        </div>
        <Button 
          type="submit" 
          disabled={loading || !url.trim()}
          className="h-12 px-6"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            'Generate'
          )}
        </Button>
        <Button 
          type="button" 
          variant="outline" 
          onClick={handleClear}
          className="h-12 px-4"
          disabled={loading}
        >
          <X className="h-4 w-4" />
        </Button>
      </form>
      
      {error && (
        <p className="text-sm text-destructive text-center">{error}</p>
      )}
    </div>
  );
}