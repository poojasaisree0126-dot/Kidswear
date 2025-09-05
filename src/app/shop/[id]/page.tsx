import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import ProductDetail, { Product } from '@/components/ProductDetail';

type PageProps = { params: { id: string } };

const pick = (...vals: any[]) => vals.find((v) => v !== undefined && v !== null && v !== '');

export default async function ProductPage({ params }: PageProps) {
  const id = params.id;

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq(pick('id', 'ID', 'product_id') as string, id)
    .maybeSingle();

  if (error || !data) notFound();

  const rawPrice = Number(pick(data.Price, data.price, data.unit_price, 0));
  const priceCents = Number.isFinite(rawPrice) ? Math.round(rawPrice * 100) : 0;

  const product: Product = {
    id: pick(data.id, data.ID, data.product_id) as number | string,
    name: (pick(data.Name, data.name, data.title, 'Unnamed') as string).toString(),
    description: (pick(data.Description, data.description, data.subtitle, '') as string).toString(),
    gender: (pick(data.Gender, data.gender, data.tag, null) as string | null),
    priceCents,
    imageUrl: (pick(data.Image, data.image, data.image_url, data.imageUrl, data.thumbnail, data.photo) as string) || '',
    sizes: ((pick(data.Sizes, data.sizes, data.size_options, '1-2Y,2-3Y,3-4Y') as string) || '')
      .split(',')
      .map((s: string) => s.trim())
      .filter(Boolean),
  };

  return <ProductDetail product={product} />;
}
