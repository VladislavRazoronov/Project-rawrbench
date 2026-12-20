import { NextResponse } from 'next/server';
import { getAllModels } from '@/app/lib/models';

export async function GET() {
  const products = await getAllModels();
  return NextResponse.json(products);
}
