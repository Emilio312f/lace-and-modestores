import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { promises as fs } from 'fs';
import path from 'path';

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

    // Process multiple images
    if (imagesBase64 && Array.isArray(imagesBase64)) {
      for (const base64 of imagesBase64) {
        if (base64.startsWith('data:image')) {
          const matches = base64.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
          
          if (matches && matches.length === 3) {
            const ext = matches[1];
            const base64Data = matches[2];
            const buffer = Buffer.from(base64Data, 'base64');
            
            const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
            try {
              await fs.access(uploadsDir);
            } catch {
              await fs.mkdir(uploadsDir, { recursive: true });
            }

            const fileName = `product-${Date.now()}-${Math.random().toString(36).substr(2, 5)}.${ext}`;
            const filePath = path.join(uploadsDir, fileName);
            
            await fs.writeFile(filePath, buffer);
            imageUrls.push(`/uploads/${fileName}`);
          }
        } else {
          // If it's a direct URL instead of base64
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
