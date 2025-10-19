import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Globe } from 'lucide-react';
import { UrlMetadata } from '@/types/metadata';

interface PreviewCardProps {
  metadata: UrlMetadata;
}

export function PreviewCard({ metadata }: PreviewCardProps) {
  const { title, description, image, favicon, url } = metadata;
  
  const handleCardClick = () => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card 
      className="w-full max-w-2xl mx-auto cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] group"
      onClick={handleCardClick}
    >
      <CardContent className="p-0">
        {/* Image Section */}
        {image && (
          <div className="relative overflow-hidden rounded-t-lg">
            <img
              src={image}
              alt={title}
              className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        )}
        
        {/* Content Section */}
        <div className="p-6 space-y-4">
          {/* Header with favicon and URL */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              {favicon ? (
                <img
                  src={favicon}
                  alt=""
                  className="w-4 h-4 rounded-sm flex-shrink-0"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              ) : (
                <Globe className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              )}
              <span className="text-sm text-muted-foreground truncate">
                {new URL(url).hostname}
              </span>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          </div>
          
          {/* Title */}
          <h3 className="text-xl font-semibold leading-tight line-clamp-2 group-hover:text-primary transition-colors duration-200">
            {title}
          </h3>
          
          {/* Description */}
          {description && (
            <p className="text-muted-foreground leading-relaxed line-clamp-3">
              {description}
            </p>
          )}
          
          {/* URL Badge */}
          <div className="pt-2">
            <Badge variant="secondary" className="text-xs">
              {url}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}