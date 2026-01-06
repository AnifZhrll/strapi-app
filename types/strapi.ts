export interface StrapiImage {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number;
  height: number;
  formats: {
    large?: ImageFormat;
    medium?: ImageFormat;
    small?: ImageFormat;
    thumbnail?: ImageFormat;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: any;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface ImageFormat {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  path: string | null;
  size: number;
  width: number;
  height: number;
  sizeInBytes: number;
}

export interface HeroSection {
  id: number;
  Title: string;
  Subtitle: string;
  Image: StrapiImage;
  BackgroundCover: StrapiImage;
}

export interface StrapiArticle {
  id: number;
  documentId: string;
  slug: string;
  description: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  Intellibron: string;
  HeroSection: HeroSection;
}

export interface StrapiResponse<T> {
  data: T[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface MenuItem {
  id: number;
  label: string;
  url: string;
}

export interface TopBar {
  id: number;
  documentId: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  menuItems: MenuItem[];
}

export interface StrapiSingleResponse<T> {
  data: T;
  meta?: any;
}
