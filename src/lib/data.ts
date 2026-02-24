import type { Product, Category, Video, Benefit } from './types';
import { Tag, ShieldCheck, Truck, Youtube } from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  return {
    url: image?.imageUrl || `https://picsum.photos/seed/${id}/400/500`,
    hint: image?.imageHint || 'placeholder'
  }
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Fone de Ouvido Sem Fio com Cancelamento de Ruído',
    price: 399.90,
    originalPrice: 599.90,
    rating: 4.8,
    reviewCount: 1250,
    imageUrl: findImage('product-1').url,
    imageHint: findImage('product-1').hint,
    category: 'tech',
    affiliateUrl: '#',
  },
  {
    id: '2',
    name: 'Smartwatch Moderno com Monitor de Atividade',
    price: 799.00,
    rating: 4.6,
    reviewCount: 890,
    imageUrl: findImage('product-2').url,
    imageHint: findImage('product-2').hint,
    category: 'tech',
    affiliateUrl: '#',
  },
  {
    id: '3',
    name: 'Drone Compacto 4K com GPS',
    price: 2499.99,
    originalPrice: 2999.99,
    rating: 4.9,
    reviewCount: 450,
    imageUrl: findImage('product-3').url,
    imageHint: findImage('product-3').hint,
    category: 'tech',
    affiliateUrl: '#',
  },
  {
    id: '4',
    name: 'Caixa de Som Bluetooth Portátil à Prova d\'Água',
    price: 249.90,
    rating: 4.7,
    reviewCount: 2300,
    imageUrl: findImage('product-4').url,
    imageHint: findImage('product-4').hint,
    category: 'tech',
    affiliateUrl: '#',
  },
  {
    id: '5',
    name: 'Mouse Gamer Ergonômico com RGB',
    price: 329.50,
    originalPrice: 450.00,
    rating: 4.8,
    reviewCount: 980,
    imageUrl: findImage('product-5').url,
    imageHint: findImage('product-5').hint,
    category: 'tech',
    affiliateUrl: '#',
  },
  {
    id: '6',
    name: 'Teclado Mecânico Compacto Sem Fio',
    price: 699.90,
    rating: 4.9,
    reviewCount: 650,
    imageUrl: findImage('product-6').url,
    imageHint: findImage('product-6').hint,
    category: 'tech',
    affiliateUrl: '#',
  },
  {
    id: '7',
    name: 'Webcam Full HD 1080p para Streaming',
    price: 450.00,
    rating: 4.6,
    reviewCount: 1120,
    imageUrl: findImage('product-7').url,
    imageHint: findImage('product-7').hint,
    category: 'tech',
    affiliateUrl: '#',
  },
  {
    id: '8',
    name: 'Headset de Realidade Virtual Imersivo',
    price: 3200.00,
    originalPrice: 4000.00,
    rating: 4.7,
    reviewCount: 320,
    imageUrl: findImage('product-8').url,
    imageHint: findImage('product-8').hint,
    category: 'tech',
    affiliateUrl: '#',
  },
];

export const categories: Category[] = [
  { id: '1', name: 'Tech', slug: 'tech', imageUrl: findImage('category-tech').url, imageHint: findImage('category-tech').hint },
  { id: '2', name: 'Moda', slug: 'moda', imageUrl: findImage('category-moda').url, imageHint: findImage('category-moda').hint },
  { id: '3', name: 'Casa', slug: 'casa', imageUrl: findImage('category-casa').url, imageHint: findImage('category-casa').hint },
  { id: '4', name: 'Saúde', slug: 'saude', imageUrl: findImage('category-saude').url, imageHint: findImage('category-saude').hint },
];

export const videos: Video[] = [
  {
    id: '1',
    title: 'Top 5 Gadgets que Você Precisa Conhecer em 2026',
    thumbnailUrl: findImage('video-thumb-1').url,
    imageHint: findImage('video-thumb-1').hint,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: '2',
    title: 'Unboxing do Novo Smartphone XYZ: Vale a Pena?',
    thumbnailUrl: findImage('video-thumb-2').url,
    imageHint: findImage('video-thumb-2').hint,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: '3',
    title: 'Comparativo: Os Melhores Smartwatches do Mercado',
    thumbnailUrl: findImage('video-thumb-3').url,
    imageHint: findImage('video-thumb-3').hint,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: '4',
    title: 'Como Montar uma Casa Inteligente com Pouco Dinheiro',
    thumbnailUrl: findImage('video-thumb-4').url,
    imageHint: findImage('video-thumb-4').hint,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
];

export const benefits: Benefit[] = [
  {
    id: '1',
    title: 'Preços Competitivos',
    description: 'Encontramos e atualizamos os melhores preços e promoções para você.',
    icon: Tag,
  },
  {
    id: '2',
    title: 'Curadoria de Qualidade',
    description: 'Nossa equipe seleciona apenas produtos bem avaliados e de alta qualidade.',
    icon: ShieldCheck,
  },
  {
    id: '3',
    title: 'Atualizações Diárias',
    description: 'Novos deals e ofertas são adicionados todos os dias para você não perder nada.',
    icon: Truck,
  },
];
