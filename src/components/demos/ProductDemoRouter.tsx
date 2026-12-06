import type { ProductRecord } from '@/types/content';
import { EnterpriseAppDemo } from './EnterpriseAppDemo';
import { HealthneutronDemo } from './HealthneutronDemo';
import { IVisitDemo } from './IVisitDemo';
import { StratifyDemo } from './StratifyDemo';

interface ProductDemoRouterProps {
  product: ProductRecord;
}

/**
 * Maps a structured product's `demoTemplate` field to its dedicated interactive demo,
 * falling back cleanly to the generic blueprint template for newly added CMS products.
 */
export function ProductDemoRouter({ product }: ProductDemoRouterProps) {
  switch (product.demoTemplate) {
    case 'healthneutron':
      return <HealthneutronDemo />;
    case 'ivisit':
      return <IVisitDemo />;
    case 'stratify':
      return <StratifyDemo />;
    default:
      return <EnterpriseAppDemo template={product.demoTemplate} product={product} />;
  }
}
