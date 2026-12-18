export interface Model {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

const MODELS: Model[] = [
  { id: 'derg', name: 'Classic Dragon', price: 20, description: 'Just a regular dragon.', imageUrl: '/models/derg.png' },
  { id: 'cderg', name: 'Chinese anthro Dragon', price: 15, description: 'Anthropomorphic dragon in eastern style.', imageUrl: '/models/cderg.png' },
  { id: 'aderg', name: 'Anthro Dragon', price: 15, description: 'Anthropomorphic dragon.', imageUrl: '/models/aderg.png' },
  { id: 'cdergtr', name: 'Chinese anthro Dragon taur', price: 20, description: 'Anthropomorphic dragon in eastern style with taur(centaur-like) body structure.', imageUrl: '/models/cdergtr.png' },
];

export async function getAllModels(): Promise<Model[]> {
  return MODELS;
}

export async function getModel(id: string): Promise<Model | null> {
  const model = MODELS.find((model) => model.id === id)
  return model === undefined ? null : model;
}