export type Product = {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  description: string;
  alt: string;
};

export type GalleryImage = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type Ornament = {
  id: string;
  article: string;
  name: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  search: string;
};

export type ServiceGroup = {
  title: string;
  note?: string;
  items: Product[];
};

export type Benefit = {
  title: string;
  description: string;
};

export type Capability = {
  title: string;
  description: string;
};
