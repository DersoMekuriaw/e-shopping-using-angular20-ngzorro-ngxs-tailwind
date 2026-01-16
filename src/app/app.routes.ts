import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { LoginComponent } from './portal/pages/auth/login/login.component';
import { RegisterComponent } from './portal/pages/auth/register/register.component';
import { ProductListComponent } from './portal/pages/product/product-list.component';
import { ProductDetailComponent } from './portal/pages/product/product-detail.component';
import { CartComponent } from './portal/pages/cart/cart.component';
import { CheckoutComponent } from './portal/pages/checkout/checkout.component';
import { OrderHistoryComponent } from './portal/pages/orders/order-history.component';
import { OrderDetailComponent } from './portal/pages/orders/order-detail.component';
import { ProfileComponent } from './back-office/(features)/profile/profile.component';
import { ProductManagementComponent } from './back-office/pages/admin/product-management.component';
import { CategoryManagementComponent } from './back-office/pages/admin/category-management.component';
import { OrderManagementComponent } from './back-office/pages/admin/order-management.component';
import { HomeComponent } from './portal/pages/home/home.component';

export const routes: Routes = [
	{ path: '', component: HomeComponent },
	{ path: 'login', component: LoginComponent },
	{ path: 'register', component: RegisterComponent },
	{ path: 'products', component: ProductListComponent },
	{ path: 'product/:id', component: ProductDetailComponent },
	{ path: 'cart', component: CartComponent },
	{ path: 'checkout', component: CheckoutComponent, canActivate: [AuthGuard] },
	{ path: 'orders', component: OrderHistoryComponent, canActivate: [AuthGuard] },
	{ path: 'order/:id', component: OrderDetailComponent, canActivate: [AuthGuard] },
	{ path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
	{
		path: 'admin/products',
		component: ProductManagementComponent,
		canActivate: [AuthGuard]
	},
	{
		path: 'admin/categories',
		component: CategoryManagementComponent,
		canActivate: [AuthGuard]
	},
	{
		path: 'admin/orders',
		component: OrderManagementComponent,
		canActivate: [AuthGuard]
	}
];
