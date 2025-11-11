import StatsCard from '../StatsCard';
import { Package } from 'lucide-react';

export default function StatsCardExample() {
  return (
    <div className="p-4 max-w-xs">
      <StatsCard
        title="Total Products"
        value="1,723"
        icon={Package}
        trend={{ value: 12, isPositive: true }}
        testId="stats-products"
      />
    </div>
  );
}
