import React from 'react';
import { Spinner } from '@/components/common/Spinner/Spinner';
import { CategoryEmptyState } from './ui/CategoryEmptyState';
import { CategoryCard } from './ui/CategoryCard';
import type { Category } from '@/interfaces/category.interface';

interface CategoryListProps {
  loading: boolean;
  categories: Category[];
  onOpenCreateModal: () => void;
  onOpenEditModal: (category: Category) => void;
}

export const CategoryList: React.FC<CategoryListProps> = ({
  loading,
  categories,
  onOpenCreateModal,
  onOpenEditModal,
}) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3 text-slate-400">
        <Spinner />
      </div>
    );
  }

  if (categories.length === 0) {
    return <CategoryEmptyState onCreateClick={onOpenCreateModal} />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 pb-16 sm:pb-0">
      {categories.map((cat) => (
        <CategoryCard key={cat.id} category={cat} onEdit={onOpenEditModal} />
      ))}
    </div>
  );
};