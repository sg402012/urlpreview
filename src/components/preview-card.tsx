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
      className="w-full max-w-2xl mx-auto cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.01] group border-0 shadow-lg bg-white/80 backdrop-blur-sm"
      onClick={handleCardClick}
    >
      <CardContent className="p-0">
        {/* Image Section */}
        {image && (
          <div className="relative overflow-hidden rounded-t-lg">
            <img
              src={image}
              alt={title}
              className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-white/90 backdrop-blur-sm rounded-full p-2">
                <ExternalLink className="w-4 h-4 text-gray-700" />
              </div>
            </div>
          </div>
        )}
        
        {/* Content Section */}
        <div className="p-6 space-y-4">
          {/* Header with favicon and URL */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              {favicon ? (
                <div className="w-5 h-5 rounded-sm overflow-hidden flex-shrink-0 bg-gray-100">
                  <img
                    src={favicon}
                    alt=""
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.parentElement!.innerHTML = '<div class="w-full h-full bg-gray-200 flex items-center justify-center"><svg class="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clip-rule="evenodd"></path></svg></div>';
                    }}
                  />
                </div>
              ) : (
                <div className="w-5 h-5 rounded-sm bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <Globe className="w-3 h-3 text-gray-400" />
                </div>
              )}
              <span className="text-sm font-medium text-gray-600 truncate">
                {new URL(url).hostname}
              </span>
            </div>
            {!image && (
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </div>
            )}
          </div>
          
          {/* Title */}
          <h3 className="text-2xl font-bold leading-tight line-clamp-2 text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
            {title}
          </h3>
          
          {/* Description */}
          {description && description !== 'No description available' && (
            <p className="text-gray-600 leading-relaxed line-clamp-3 text-base">
              {description}
            </p>
          )}
          
          {/* URL Badge */}
          <div className="pt-2 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <Badge variant="secondary" className="text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
                <span className="truncate max-w-[300px]">{url}</span>
              </Badge>
              <span className="text-xs text-gray-400 font-medium">Click to visit</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}