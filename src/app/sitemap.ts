import { promises as fs } from 'fs';
import type { MetadataRoute } from 'next';
import path from 'path';

import { siteUrl } from '@/lib/siteUrl';

/** Indexable pages that shouldn't be advertised, such as promotional landing pages */
const excludedPaths = [
  /^\/courses-and-tuition\/sleep-consultant\/\d+-off(-\d+)?$/u,
  /^\/student-resources\/blog\/student-features\/teresa-sedlmair\/\$300-off$/u,
  /^\/offer-expired$/u,
];

// Folders that never map 1:1 to a URL segment
const isNonRouteSegment = (name: string): boolean => /^(\[|_|@)/u.test(name);

const isNoIndex = async (file: string): Promise<boolean> => {
  const source = await fs.readFile(file, 'utf8');
  return /\bnoIndex:\s*true\b|robots:\s*\{[^}]*\bindex:\s*false/u.test(source);
};

const getAppDirectoryPages = async (filePath = 'src/app'): Promise<MetadataRoute.Sitemap> => {
  const result: MetadataRoute.Sitemap = [];
  const files = await fs.readdir(filePath);
  for (const f of files) {
    const fullname = path.join(filePath, f);
    const stat = await fs.stat(fullname);
    if (stat.isDirectory() && !stat.isSymbolicLink()) {
      if (!isNonRouteSegment(f)) {
        result.push(...await getAppDirectoryPages(fullname));
      }
    } else if (stat.isFile() && /^page\.(tsx|jsx)$/u.test(f)) {
      const urlPath = getUrlPath(filePath);
      if (excludedPaths.some(p => p.test(urlPath)) || await isNoIndex(fullname)) {
        continue;
      }
      result.push({
        url: `${siteUrl}${urlPath}`,
        priority: getPriority(urlPath),
      });
    }
  }
  return result;
};

/** Converts a directory under src/app to a URL path, dropping route groups such as "(main)" */
const getUrlPath = (filePath: string): string => filePath
  .replaceAll('\\', '/')
  .substring('src/app'.length)
  .split('/')
  .filter(segment => !/^\(.*\)$/u.test(segment))
  .join('/');

const getPriority = (urlPath: string): number => {
  if (urlPath === '') {
    return 1;
  }
  if (urlPath === '/courses-and-tuition' || urlPath === '/faq') {
    return 0.9;
  }
  if (/^\/courses-and-tuition\/[^/]+$/u.test(urlPath)) { // course pages
    return 0.8;
  }
  if (/^\/(terms|enrollment-agreement)(-gb)?$/u.test(urlPath) || urlPath.endsWith('/get-a-preview')) {
    return 0.1;
  }
  return 0.5;
};

const sitemap = async (): Promise<MetadataRoute.Sitemap> => getAppDirectoryPages();

export default sitemap;
