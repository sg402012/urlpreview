import { UrlMetadata, MetadataError } from '@/types/metadata';

const CORS_PROXY = 'https://api.allorigins.win/get?url=';

export async function fetchUrlMetadata(url: string): Promise<UrlMetadata> {
  try {
    // Validate URL
    const urlObj = new URL(url);
    
    // Fetch HTML content through CORS proxy
    const response = await fetch(`${CORS_PROXY}${encodeURIComponent(url)}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch URL: ${response.status}`);
    }
    
    const data = await response.json();
    const html = data.contents;
    
    // Parse HTML to extract metadata
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    
    // Extract metadata
    const title = extractTitle(doc, url);
    const description = extractDescription(doc);
    const image = extractImage(doc, urlObj.origin);
    const favicon = extractFavicon(doc, urlObj.origin);
    
    return {
      title,
      description,
      image,
      favicon,
      url
    };
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : 'Failed to fetch metadata');
  }
}

function extractTitle(doc: Document, url: string): string {
  // Try Open Graph title first
  const ogTitle = doc.querySelector('meta[property="og:title"]')?.getAttribute('content');
  if (ogTitle) return ogTitle;
  
  // Try Twitter title
  const twitterTitle = doc.querySelector('meta[name="twitter:title"]')?.getAttribute('content');
  if (twitterTitle) return twitterTitle;
  
  // Try regular title tag
  const title = doc.querySelector('title')?.textContent;
  if (title) return title.trim();
  
  // Fallback to URL
  return new URL(url).hostname;
}

function extractDescription(doc: Document): string {
  // Try Open Graph description
  const ogDescription = doc.querySelector('meta[property="og:description"]')?.getAttribute('content');
  if (ogDescription) return ogDescription;
  
  // Try Twitter description
  const twitterDescription = doc.querySelector('meta[name="twitter:description"]')?.getAttribute('content');
  if (twitterDescription) return twitterDescription;
  
  // Try meta description
  const metaDescription = doc.querySelector('meta[name="description"]')?.getAttribute('content');
  if (metaDescription) return metaDescription;
  
  return 'No description available';
}

function extractImage(doc: Document, origin: string): string {
  // Try Open Graph image
  const ogImage = doc.querySelector('meta[property="og:image"]')?.getAttribute('content');
  if (ogImage) return resolveUrl(ogImage, origin);
  
  // Try Twitter image
  const twitterImage = doc.querySelector('meta[name="twitter:image"]')?.getAttribute('content');
  if (twitterImage) return resolveUrl(twitterImage, origin);
  
  // Try first img tag
  const firstImg = doc.querySelector('img')?.getAttribute('src');
  if (firstImg) return resolveUrl(firstImg, origin);
  
  return '';
}

function extractFavicon(doc: Document, origin: string): string {
  // Try various favicon selectors
  const selectors = [
    'link[rel="icon"]',
    'link[rel="shortcut icon"]',
    'link[rel="apple-touch-icon"]',
    'link[rel="apple-touch-icon-precomposed"]'
  ];
  
  for (const selector of selectors) {
    const favicon = doc.querySelector(selector)?.getAttribute('href');
    if (favicon) return resolveUrl(favicon, origin);
  }
  
  // Fallback to default favicon path
  return `${origin}/favicon.ico`;
}

function resolveUrl(url: string, origin: string): string {
  if (url.startsWith('http')) return url;
  if (url.startsWith('//')) return `https:${url}`;
  if (url.startsWith('/')) return `${origin}${url}`;
  return `${origin}/${url}`;
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}