export interface Item {
  id: string;
  name: string;
  description: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateItemInput {
  name: string;
  description?: string;
  category?: string;
}

export interface UpdateItemInput {
  name?: string;
  description?: string;
  category?: string;
}
