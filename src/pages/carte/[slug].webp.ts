import sharp from 'sharp';
import { opere } from '../../dati';

export async function getStaticPaths() {
  return (await opere()).map((o) => ({ params: { slug: o.id }, props: { foto: o.data.foto_quadrata || o.data.foto[0].immagine } }));
}

export async function GET({ props }: { props: { foto: string } }) {
  const dati = await sharp(`public${props.foto}`).resize(480, 480, { fit: 'cover' }).webp({ quality: 80 }).toBuffer();
  return new Response(new Uint8Array(dati), { headers: { 'Content-Type': 'image/webp' } });
}
