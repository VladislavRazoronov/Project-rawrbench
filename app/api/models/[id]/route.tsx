import { NextResponse } from 'next/server';
import { getModel } from '@/app/lib/models';

export async function GET({params}:RouteContext<"/api/models/[id]">) {
  const {id} = await params
  const product = await getModel(id);
  return NextResponse.json(product);
}