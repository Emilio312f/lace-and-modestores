import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { put } from '@vercel/blob';

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json({ error: 'Error deleting product' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const data = await request.json();
    const { name, description, price, category, imagesBase64, existingImages } = data;

    let imageUrls: string[] = Array.isArray(existingImages) ? [...existingImages] : [];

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
        }
      }
    }

    const coverImage = imageUrls.length > 0 ? imageUrls[0] : '';

    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        description,
        price: parseFloat(price),
        category,
        image: coverImage,
        images: JSON.stringify(imageUrls),
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json({ error: 'Error updating product' }, { status: 500 });
  }
}
