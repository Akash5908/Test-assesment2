'use client';

import { useState } from 'react';
import { Item } from '@/types';
import { useItems, useCreateItem, useUpdateItem, useDeleteItem } from '@/hooks/use-items';
import { ItemList } from '@/components/items/item-list';
import { ItemForm } from '@/components/items/item-form';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { CreateItemInput } from '@/lib/schemas';

export default function ItemsPage() {
  const { items, loading, error, refetch } = useItems();
  const { createItem, loading: creating } = useCreateItem();
  const { updateItem, loading: updating } = useUpdateItem();
  const { deleteItem, loading: deleting } = useDeleteItem();
  
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  const handleCreate = async (data: CreateItemInput) => {
    await createItem(data);
    refetch();
  };

  const handleUpdate = async (data: CreateItemInput) => {
    if (editingItem) {
      await updateItem(editingItem.id, data);
      refetch();
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      await deleteItem(id);
      refetch();
    }
  };

  const handleEdit = (item: Item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive text-lg">{error}</p>
        <Button variant="outline" onClick={refetch} className="mt-4">
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Items</h1>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add New Item
        </Button>
      </div>

      <ItemList
        items={items}
        loading={loading || creating || updating || deleting}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {showForm && (
        <ItemForm
          item={editingItem}
          onSubmit={editingItem ? handleUpdate : handleCreate}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}
