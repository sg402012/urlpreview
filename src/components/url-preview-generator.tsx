import { useState } from 'react';
import { UrlInput } from '@/components/url-input';
import { PreviewCard } from '@/components/preview-card';
import { ShareButtons } from '@/components/share-buttons';
import { fetchUrlMetadata } from '@/lib/metadata';
import { UrlMetadata } from '@/types/metadata';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Link as LinkIcon, Sparkles } from 'lucide-react';

export function UrlPreviewGenerator() {
  const [metadata, setMetadata] = useState<UrlMetadata | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (url: string) => {
    setLoading(true);
    setError(null);
    setMetadata(null);

    try {
      const result = await fetchUrlMetadata(url);
      setMetadata(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch URL metadata');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setMetadata(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-6 shadow-lg">
            <LinkIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            URL Preview Generator
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Generate rich preview cards for any URL by extracting metadata from websites. 
            Perfect for social sharing and content curation.
          </p>
        </div>

        {/* URL Input */}
        <div className="mb-10">
          <UrlInput 
            onGenerate={handleGenerate}
            onClear={handleClear}
            loading={loading}
          />
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-8">
            <Alert variant="destructive" className="max-w-2xl mx-auto border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-red-700">{error}</AlertDescription>
            </Alert>
          </div>
        )}

        {/* Preview Card */}
        {metadata && (
          <div className="space-y-8 animate-in fade-in-50 duration-700 slide-in-from-bottom-4">
            <PreviewCard metadata={metadata} />
            <ShareButtons metadata={metadata} />
          </div>
        )}

        {/* Empty State */}
        {!metadata && !loading && !error && (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
              <Sparkles className="w-16 h-16 text-blue-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Ready to Generate Previews</h3>
            <p className="text-gray-600 text-lg max-w-md mx-auto">
              Enter any URL above to extract its metadata and create a beautiful preview card.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}