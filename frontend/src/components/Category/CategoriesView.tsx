import React from "react";
import { useCategories } from "@/hooks/useCategories";
import { CategoryUI } from './components/CategoryUI'
export const CategoriesView: React.FC = () => {
  const categoriesState = useCategories();

  return <CategoryUI {...categoriesState} />;

 
};
