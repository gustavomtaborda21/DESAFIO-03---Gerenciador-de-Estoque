'use client';

import { useState } from 'react';
import { Button } from './components/Button';
import { Card, CardContent, CardHeader } from './components/Card';
import { Save, Trash2 } from 'lucide-react';

interface Item {
  name: string;
  quantity: number;
  avatarUrl: string;
}

export default function PerfilPage() {
  const [form, setForm] = useState<Item>({
    name: '',
    quantity: 0,
    avatarUrl: ''
  });

  const [items, setItems] = useState<Item[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === 'quantity' ? Number(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name) return;

    setItems((prev) => [...prev, form]);

    setForm({
      name: '',
      quantity: 0,
      avatarUrl: ''
    });
  };

  const handleRemove = (indexToRemove: number) => {
    setItems((prevItems) => {
      const item = prevItems[indexToRemove];

      if (item.quantity > 0) {
        alert('Não é possível remover itens com quantidade maior que 0.');
        return prevItems;
      }

      return prevItems.filter((_, index) => index !== indexToRemove);
    });
  };

  return (
    <div className="min-h-screen dark:bg-black p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader 
          title="Gerenciador de estoque" 
          description="Adicione os itens abaixo." 
        />
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Nome do Item
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Quantidade
              </label>
              <input
                type="number"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                URL da Imagem
              </label>
              <input
                name="avatarUrl"
                value={form.avatarUrl}
                onChange={handleChange}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <Button type="submit" className="w-full" icon={<Save size={18} />}>
              Salvar Item
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {items.map((item, index) => (
          <Card key={index}>
            <CardHeader
              title={item.name}
              description={`Quantidade: ${item.quantity}`}
            />
            <CardContent>
              <div className="flex justify-between items-center">
                {item.avatarUrl && (
                  <img
                    src={item.avatarUrl}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-md"
                  />
                )}

                <Button
                  type="button"
                  onClick={() => handleRemove(index)}
                  disabled={item.quantity > 0}
                  className={`text-white ${
                    item.quantity > 0
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-red-500 hover:bg-red-600'
                  }`}
                  icon={<Trash2 size={18} />}
                >
                  Remover
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}