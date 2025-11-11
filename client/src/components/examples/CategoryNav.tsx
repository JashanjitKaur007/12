import CategoryNav from '../CategoryNav';

export default function CategoryNavExample() {
  const mockCategories = [
    { id: '1', name: 'Snacks' },
    { id: '2', name: 'Beverages' },
    { id: '3', name: 'Healthy Options' },
    { id: '4', name: 'Candy' },
    { id: '5', name: 'Energy Drinks' },
  ];

  return (
    <CategoryNav 
      categories={mockCategories}
      onCategorySelect={(id) => console.log('Selected category:', id)}
    />
  );
}
