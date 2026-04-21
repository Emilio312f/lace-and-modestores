import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { put } from '@vercel/blob';

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(products);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Error fetching products' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, description, price, category, imagesBase64 } = data;

    let imageUrls: string[] = [];

    if (imagesBase64 && Array.isArray(imagesBase64)) {
      for (const base64 of imagesBase64) {
        if (base64.startsWith('data:image')) {
          const matches = base64.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
          
          if (matches && matches.length === 3) {
            const ext = matches[1];
            const base64Data = matches[2];
            const buffer = Buffer.from(base64Data, 'base64');
            
            const fileName = `product-${Date.now()}-${Math.random().toString(36).substr(2, 5)}.${ext}`;
            
            // Subir a Vercel Blob en la nube
            const blob = await put(fileName, buffer, {
              access: 'public',
            });
            
            imageUrls.push(blob.url);
          }
        } else {
          imageUrls.push(base64);
        }
      }
    }

    const coverImage = imageUrls.length > 0 ? imageUrls[0] : '';
    
    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        category,
        image: coverImage,
        images: JSON.stringify(imageUrls),
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Error creating product' }, { status: 500 });
  }
}
