# Store Management System

A complete, production-ready Store Management System built with React. This is a **frontend-only** application that uses localStorage for data persistence - no backend required!

## ✨ Features

### Core Functionality
- **Dashboard Analytics**: Real-time statistics, sales charts, and activity tracking
- **Product Management**: Full CRUD operations with SKU tracking, stock levels, and pricing
- **Category Management**: Organize products into customizable categories
- **Order Management**: Shopping cart, order creation, and order tracking
- **Customer Management**: Customer profiles with purchase history
- **Inventory Management**: Stock tracking with transaction history (stock in/out)
- **Reports & Analytics**: Sales trends, best-selling products, revenue by category
- **Settings**: Store configuration, data export/import, and system preferences

### Authentication & Security
- Role-based access control (Admin, Manager, Cashier)
- Protected routes with permission validation
- Fake authentication system for demo purposes

### User Experience
- Responsive design with Tailwind CSS
- Interactive charts and visualizations
- Toast notifications for user feedback
- Modal-based forms for clean UI
- Real-time search and filtering

## 🛠️ Tech Stack

- **React 18.2.0** - UI library with functional components
- **Vite 5.0.8** - Build tool and dev server
- **React Router v6** - Client-side routing with protected routes
- **Tailwind CSS 3.4.0** - Utility-first CSS framework
- **Recharts 2.10.3** - Charts and data visualization
- **Lucide React** - Modern icon library
- **date-fns 3.0.0** - Date formatting and manipulation
- **Context API** - Global state management (no Redux)
- **localStorage** - Data persistence

## 📁 Project Structure

```
store-management-system/
├── src/
│   ├── app/
│   │   ├── App.jsx                 # Main app wrapper with context providers
│   │   └── routes.jsx              # Route definitions
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx          # Top navigation bar
│   │   │   ├── Sidebar.jsx         # Side navigation menu
│   │   │   └── ProtectedRoute.jsx  # Route protection wrapper
│   │   └── ui/
│   │       ├── Button.jsx          # Reusable button component
│   │       ├── Input.jsx           # Form input component
│   │       ├── Select.jsx          # Dropdown select component
│   │       ├── Modal.jsx           # Modal dialog component
│   │       ├── Badge.jsx           # Badge/tag component
│   │       ├── Loader.jsx          # Loading spinner
│   │       ├── Toast.jsx           # Toast notification
│   │       └── Table.jsx           # Data table component
│   ├── context/
│   │   ├── AuthContext.jsx         # Authentication state
│   │   ├── ProductContext.jsx      # Product CRUD operations
│   │   ├── CategoryContext.jsx     # Category management
│   │   ├── OrderContext.jsx        # Order management
│   │   ├── CustomerContext.jsx     # Customer management
│   │   └── InventoryContext.jsx    # Inventory tracking
│   ├── data/
│   │   ├── users.js                # Demo user accounts
│   │   ├── initialProducts.js      # Sample products
│   │   ├── initialCategories.js    # Sample categories
│   │   └── initialCustomers.js     # Sample customers
│   ├── hooks/
│   │   ├── useAuth.js              # Authentication hook
│   │   ├── useProducts.js          # Products hook
│   │   ├── useOrders.js            # Orders hook
│   │   └── useLocalStorage.js      # localStorage sync hook
│   ├── pages/
│   │   ├── auth/
│   │   │   └── Login.jsx           # Login page
│   │   ├── dashboard/
│   │   │   ├── Dashboard.jsx       # Main dashboard
│   │   │   └── components/         # Dashboard widgets
│   │   ├── products/
│   │   │   ├── ProductList.jsx     # Product listing
│   │   │   ├── ProductForm.jsx     # Product form
│   │   │   └── components/         # Product components
│   │   ├── categories/
│   │   │   └── CategoryList.jsx    # Category management
│   │   ├── orders/
│   │   │   ├── OrderList.jsx       # Order listing
│   │   │   └── NewOrder.jsx        # Order creation
│   │   ├── customers/
│   │   │   └── CustomerList.jsx    # Customer management
│   │   ├── inventory/
│   │   │   └── Inventory.jsx       # Inventory tracking
│   │   ├── reports/
│   │   │   └── Reports.jsx         # Analytics reports
│   │   └── settings/
│   │       └── Settings.jsx        # System settings
│   ├── utils/
│   │   ├── constants.js            # App constants
│   │   ├── helpers.js              # Helper functions
│   │   └── calculations.js         # Business logic calculations
│   └── main.jsx                    # App entry point
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. **Clone or download the project**
   ```bash
   cd store-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:3000`

### Demo Credentials

The system comes with three demo accounts:

| Username | Password | Role | Permissions |
|----------|----------|------|-------------|
| admin | admin123 | Admin | Full access to all features |
| manager | manager123 | Manager | Access to all except settings |
| cashier | cashier123 | Cashier | Limited to orders and customers |

## 📱 Features by Role

### Admin
- Full system access
- Manage products, categories, inventory
- View reports and analytics
- Configure system settings
- Export/import data

### Manager
- Manage products and inventory
- Process orders
- View reports
- Manage customers
- Cannot change system settings

### Cashier
- Create and view orders
- Manage customers
- View product catalog
- Limited reporting access

## 🎯 Key Features Detail

### Product Management
- Create, edit, and delete products
- Track SKU, pricing, and stock levels
- Set low stock thresholds
- Organize by categories
- Monitor product status (active/inactive)

### Order Management
- Shopping cart functionality
- Customer assignment
- Automatic tax calculation
- Stock validation
- Real-time inventory updates
- Order status tracking

### Inventory Tracking
- Stock in/out transactions
- Transaction history with notes
- Automatic stock adjustments
- Low stock warnings
- Inventory value calculation

### Analytics & Reports
- Total revenue tracking
- Best-selling products
- Revenue by category
- Sales trends visualization
- Inventory valuation

## 🎨 Customization

### Changing Store Settings
1. Login as Admin
2. Navigate to Settings
3. Update store name, currency, tax rate, etc.
4. Click "Save Settings"

### Adding New Categories
1. Navigate to Categories
2. Click "Add Category"
3. Enter name and description
4. Submit

### Importing Data
1. Go to Settings
2. Use "Clear All Data" to reset
3. Manually add your products and categories
4. Or modify initial data files in `src/data/`

## 💾 Data Persistence

All data is stored in browser localStorage with these keys:
- `auth_user` - Current user session
- `products` - Product catalog
- `categories` - Product categories
- `orders` - Order history
- `customers` - Customer database
- `inventory_transactions` - Stock movements
- `settings` - System configuration

**Note**: Clearing browser data will reset the application!

## 🏗️ Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` directory ready for deployment.

## 📄 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🤝 Contributing

This is a demo/portfolio project. Feel free to fork and customize for your needs!

## 📝 License

This project is open source and available for educational purposes.

## 🎓 Learning Resources

This project demonstrates:
- React Context API for state management
- Custom hooks pattern
- Protected routes and authentication
- localStorage for persistence
- Responsive design with Tailwind
- Component composition
- Form handling and validation
- Data visualization with charts

## 🐛 Known Limitations

- No backend integration (frontend-only demo)
- Data stored in localStorage (not production-ready for real stores)
- Fake authentication (no real security)
- No user registration (uses hardcoded users)
- No image upload functionality
- No real-time updates across tabs

## 🚀 Future Enhancements

Potential features for expansion:
- Backend API integration
- Real authentication with JWT
- Image upload for products
- Barcode scanning
- Receipt printing
- Multi-store support
- Email notifications
- Advanced reporting
- Mobile app version

---

**Built with ❤️ using React and Vite**
