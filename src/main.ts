import { bootstrapApplication } from '@angular/platform-browser';
import { ProductDashboard } from './components/product-dashboard/product-dashboard';

// Bootstrap ProductDashboard directly
bootstrapApplication(ProductDashboard).catch((err) => console.error(err));
