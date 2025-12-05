import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  UtensilsCrossed, 
  CalendarRange, 
  Users, 
  Settings, 
  Search, 
  Plus, 
  MoreVertical, 
  TrendingUp, 
  DollarSign, 
  Package,
  CheckCircle,
  XCircle,
  Clock,
  Edit2,
  Trash2,
  LogOut,
  Printer,
  FileText,
  ChefHat,
  Save,
  Bell,
  Shield,
  Minus,
  ArrowRight,
  Upload,
  Image as ImageIcon,
  Lock,
  Globe,
  Star,
  Flame,
  Calendar,
  User,
  Phone
} from 'lucide-react';
import { MENU_ITEMS } from '../constants';
import { useNavigate } from 'react-router-dom';
import { MenuItem, Category } from '../types';

// --- Mock Data ---
const INITIAL_ORDERS = [
    { id: '#ORD-9921', customer: 'Arjun Singh', email: 'arjun@example.com', phone: '+1 555-0101', items: [{ name: 'Butter Chicken', qty: 2, price: 18.99 }, { name: 'Naan', qty: 2, price: 3.50 }], total: 45.50, status: 'Processing', time: '10 mins ago', notes: 'Extra spicy please' },
    { id: '#ORD-9922', customer: 'Sarah Johnson', email: 'sarah@example.com', phone: '+1 555-0102', items: [{ name: 'Pani Puri', qty: 1, price: 8.99 }], total: 8.99, status: 'Delivered', time: '25 mins ago', notes: '' },
    { id: '#ORD-9923', customer: 'Mike Chen', email: 'mike@example.com', phone: '+1 555-0103', items: [{ name: 'Hyderabadi Biryani', qty: 1, price: 20.00 }, { name: 'Family Pack', qty: 1, price: 12.00 }], total: 32.00, status: 'Pending', time: '40 mins ago', notes: 'No onions' },
    { id: '#ORD-9924', customer: 'Emily Davis', email: 'emily@example.com', phone: '+1 555-0104', items: [{ name: 'Mango Lassi', qty: 2, price: 5.50 }], total: 11.00, status: 'Cancelled', time: '1 hour ago', notes: '' },
];

const INITIAL_RESERVATIONS = [
    { id: 1, name: 'Robert Smith', date: '2023-10-25', time: '19:00', guests: 4, status: 'Confirmed' },
    { id: 2, name: 'Priya Patel', date: '2023-10-25', time: '20:30', guests: 2, status: 'Pending' },
    { id: 3, name: 'James Wilson', date: '2023-10-26', time: '18:00', guests: 6, status: 'Confirmed' },
];

type Tab = 'dashboard' | 'orders' | 'kitchen' | 'menu' | 'reservations' | 'settings';

const AdminPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('dashboard');
    const navigate = useNavigate();
    
    // Global State
    const [orders, setOrders] = useState(INITIAL_ORDERS);
    const [menuItems, setMenuItems] = useState<MenuItem[]>(MENU_ITEMS);
    const [reservations, setReservations] = useState(INITIAL_RESERVATIONS);
    
    // Order Management State
    const [orderFilter, setOrderFilter] = useState<'All' | 'Active' | 'Completed'>('All');
    const [openActionId, setOpenActionId] = useState<string | null>(null);
    const [selectedOrder, setSelectedOrder] = useState<any | null>(null); // For Details Modal
    const [isAddOrderOpen, setIsAddOrderOpen] = useState(false); // For Add Modal

    // Menu Management State
    const [isAddMenuModalOpen, setIsAddMenuModalOpen] = useState(false);
    const [newMenuItemData, setNewMenuItemData] = useState({
        name: '',
        description: '',
        price: '',
        category: 'Main Course',
        image: '',
        spicyLevel: 0
    });

    // Reservation Management State
    const [isAddReservationOpen, setIsAddReservationOpen] = useState(false);
    const [newReservation, setNewReservation] = useState({
        name: '',
        date: '',
        time: '',
        guests: 2,
        status: 'Confirmed'
    });

    // Add Order Form State
    const [newOrderCustomer, setNewOrderCustomer] = useState('');
    const [newOrderItems, setNewOrderItems] = useState<{item: MenuItem, qty: number}[]>([]);
    const [selectedMenuItemId, setSelectedMenuItemId] = useState(MENU_ITEMS[0].id);

    // Settings State
    const [settings, setSettings] = useState({
        restaurantName: 'Swaad Dining',
        email: 'admin@swaad.com',
        phone: '+1 (555) 123-4567',
        address: '123 Spice Avenue, Flavor Town',
        taxRate: 8,
        deliveryFee: 5.00,
        currency: 'USD',
        acceptingOrders: true,
        autoPrint: false,
        emailNotifications: true,
        soundAlerts: true
    });

    // --- Helpers ---
    const handleStatusChange = (id: string, newStatus: string) => {
        setOrders(prev => prev.map(order => 
            order.id === id ? { ...order, status: newStatus as any } : order
        ));
    };

    const handleDeleteOrder = (id: string) => {
        if(window.confirm('Are you sure you want to delete this order?')) {
            setOrders(prev => prev.filter(order => order.id !== id));
            setOpenActionId(null);
            if(selectedOrder?.id === id) setSelectedOrder(null);
        }
    };

    const handlePrintInvoice = (order: any) => {
        // Simulation
        const printContent = `
            INVOICE: ${order.id}
            Customer: ${order.customer}
            Total: $${order.total.toFixed(2)}
            ------------------
            ${order.items.map((i: any) => `${i.qty}x ${i.name}`).join('\n')}
        `;
        alert(`Printing Invoice sent to printer...\n${printContent}`);
        setOpenActionId(null);
    };

    const handleAddItemToNewOrder = () => {
        const item = menuItems.find(i => i.id === selectedMenuItemId);
        if (item) {
            setNewOrderItems(prev => {
                const existing = prev.find(i => i.item.id === item.id);
                if (existing) {
                    return prev.map(i => i.item.id === item.id ? { ...i, qty: i.qty + 1 } : i);
                }
                return [...prev, { item, qty: 1 }];
            });
        }
    };

    const handleRemoveItemFromNewOrder = (id: string) => {
        setNewOrderItems(prev => prev.filter(i => i.item.id !== id));
    };

    const handleSubmitNewOrder = (e: React.FormEvent) => {
        e.preventDefault();
        if(!newOrderCustomer || newOrderItems.length === 0) return;

        const total = newOrderItems.reduce((sum, i) => sum + (i.item.price * i.qty), 0);

        const newOrder = {
            id: `#ORD-${Math.floor(1000 + Math.random() * 9000)}`,
            customer: newOrderCustomer,
            email: 'guest@example.com',
            phone: 'N/A',
            items: newOrderItems.map(i => ({ name: i.item.name, qty: i.qty, price: i.item.price })),
            total: total,
            status: 'Pending',
            time: 'Just now',
            notes: 'Manual Order'
        };

        setOrders([newOrder as any, ...orders]);
        setIsAddOrderOpen(false);
        setNewOrderCustomer('');
        setNewOrderItems([]);
    };

    const handleAddMenuItem = (e: React.FormEvent) => {
        e.preventDefault();
        const newItem: MenuItem = {
            id: `m-${Date.now()}`,
            name: newMenuItemData.name,
            description: newMenuItemData.description,
            price: parseFloat(newMenuItemData.price) || 0,
            category: newMenuItemData.category as Category,
            image: newMenuItemData.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=60',
            rating: 5.0,
            spicyLevel: newMenuItemData.spicyLevel,
            sizes: [],
            addons: []
        };
        
        setMenuItems([newItem, ...menuItems]);
        setIsAddMenuModalOpen(false);
        setNewMenuItemData({ name: '', description: '', price: '', category: 'Main Course', image: '', spicyLevel: 0 });
    };

    const handleDeleteMenuItem = (id: string) => {
        if(window.confirm('Delete this menu item?')) {
            setMenuItems(prev => prev.filter(i => i.id !== id));
        }
    };

    const handleAddReservation = (e: React.FormEvent) => {
        e.preventDefault();
        if(!newReservation.name || !newReservation.date || !newReservation.time) return;

        const newRes = {
            id: Date.now(),
            ...newReservation,
            guests: Number(newReservation.guests)
        };

        setReservations([newRes, ...reservations]);
        setIsAddReservationOpen(false);
        setNewReservation({ name: '', date: '', time: '', guests: 2, status: 'Confirmed' });
    };

    // --- Components ---

    const SidebarItem = ({ id, icon: Icon, label }: { id: Tab, icon: any, label: string }) => (
        <button 
            onClick={() => setActiveTab(id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === id 
                ? 'bg-primary text-white font-bold shadow-lg shadow-primary/30' 
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
        >
            <Icon size={20} />
            <span>{label}</span>
        </button>
    );

    const StatCard = ({ title, value, icon: Icon, trend, trendUp }: any) => (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${trendUp ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                    <Icon size={24} />
                </div>
                {trend && (
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${trendUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {trend}
                    </span>
                )}
            </div>
            <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
    );

    // --- Views ---

    const DashboardView = () => (
        <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value="$12,450" icon={DollarSign} trend="+12.5%" trendUp={true} />
                <StatCard title="Total Orders" value={orders.length} icon={ShoppingBag} trend="+5.2%" trendUp={true} />
                <StatCard title="Kitchen Load" value="High" icon={ChefHat} trend="8 Active" trendUp={false} />
                <StatCard title="Table Bookings" value={reservations.length} icon={CalendarRange} trend="-2.1%" trendUp={false} />
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Recent Activity</h3>
                    <button onClick={() => setActiveTab('orders')} className="text-primary font-bold text-sm hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-gray-400 text-xs uppercase tracking-wider border-b border-gray-100">
                                <th className="pb-3 pl-4">Order ID</th>
                                <th className="pb-3">Customer</th>
                                <th className="pb-3">Amount</th>
                                <th className="pb-3">Status</th>
                                <th className="pb-3">Time</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {orders.slice(0, 4).map((order, idx) => (
                                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                    <td className="py-4 pl-4 font-bold text-gray-900">{order.id}</td>
                                    <td className="py-4 text-gray-600">{order.customer}</td>
                                    <td className="py-4 font-bold text-gray-900">${order.total.toFixed(2)}</td>
                                    <td className="py-4">
                                        <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                                            order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                            order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                                            order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-red-100 text-red-700'
                                        }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="py-4 text-gray-400 text-xs">{order.time}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );

    const KitchenView = () => {
        const pendingOrders = orders.filter(o => o.status === 'Pending');
        const cookingOrders = orders.filter(o => o.status === 'Processing');
        const readyOrders = orders.filter(o => o.status === 'Out for Delivery'); // Reusing status for demo

        const TicketCard = ({ order, actionLabel, onAction, colorClass }: any) => (
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-lg text-gray-900">{order.id}</span>
                    <span className="text-xs text-gray-500">{order.time}</span>
                </div>
                <div className="mb-4 border-t border-b border-gray-100 py-2 space-y-1">
                    {order.items.map((item: any, idx: number) => (
                        <div key={idx} className="flex justify-between text-sm">
                            <span className="font-medium text-gray-800">{item.qty}x {item.name}</span>
                        </div>
                    ))}
                </div>
                {order.notes && (
                    <div className="bg-yellow-50 text-yellow-800 text-xs p-2 rounded mb-3">
                        Note: {order.notes}
                    </div>
                )}
                <button 
                    onClick={() => onAction(order.id)}
                    className={`w-full py-2 rounded-lg text-sm font-bold text-white ${colorClass}`}
                >
                    {actionLabel}
                </button>
            </div>
        );

        return (
            <div className="overflow-x-auto pb-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-w-[800px]">
                    {/* Pending Column */}
                    <div className="bg-gray-100/50 p-4 rounded-2xl">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <h3 className="font-bold text-gray-700">New Orders ({pendingOrders.length})</h3>
                        </div>
                        <div className="space-y-4">
                            {pendingOrders.map(order => (
                                <TicketCard 
                                    key={order.id} 
                                    order={order} 
                                    actionLabel="Start Cooking" 
                                    colorClass="bg-blue-600 hover:bg-blue-700"
                                    onAction={(id: string) => handleStatusChange(id, 'Processing')}
                                />
                            ))}
                            {pendingOrders.length === 0 && <p className="text-center text-gray-400 py-10 text-sm">No new orders</p>}
                        </div>
                    </div>

                    {/* Cooking Column */}
                    <div className="bg-gray-100/50 p-4 rounded-2xl">
                        <div className="flex items-center gap-2 mb-4">
                             <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                            <h3 className="font-bold text-gray-700">Cooking ({cookingOrders.length})</h3>
                        </div>
                        <div className="space-y-4">
                            {cookingOrders.map(order => (
                                <TicketCard 
                                    key={order.id} 
                                    order={order} 
                                    actionLabel="Mark Ready" 
                                    colorClass="bg-green-600 hover:bg-green-700"
                                    onAction={(id: string) => handleStatusChange(id, 'Out for Delivery')}
                                />
                            ))}
                             {cookingOrders.length === 0 && <p className="text-center text-gray-400 py-10 text-sm">Kitchen is clear</p>}
                        </div>
                    </div>

                     {/* Ready Column */}
                     <div className="bg-gray-100/50 p-4 rounded-2xl">
                        <div className="flex items-center gap-2 mb-4">
                             <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            <h3 className="font-bold text-gray-700">Ready / Serving ({readyOrders.length})</h3>
                        </div>
                        <div className="space-y-4">
                            {readyOrders.map(order => (
                                <TicketCard 
                                    key={order.id} 
                                    order={order} 
                                    actionLabel="Complete Order" 
                                    colorClass="bg-gray-800 hover:bg-gray-900"
                                    onAction={(id: string) => handleStatusChange(id, 'Delivered')}
                                />
                            ))}
                             {readyOrders.length === 0 && <p className="text-center text-gray-400 py-10 text-sm">No orders ready</p>}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const OrdersView = () => {
        const getFilteredOrders = () => {
            if (orderFilter === 'All') return orders;
            const activeStatuses = ['Processing', 'Pending', 'Out for Delivery'];
            const completedStatuses = ['Delivered', 'Cancelled'];
            return orders.filter(order => {
                if (orderFilter === 'Active') return activeStatuses.includes(order.status);
                if (orderFilter === 'Completed') return completedStatuses.includes(order.status);
                return true;
            });
        };

        const currentOrders = getFilteredOrders();

        return (
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-visible animate-fade-in pb-10 min-h-[500px]" onClick={() => setOpenActionId(null)}>
                 <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-4">
                         <h3 className="text-xl font-bold text-gray-900">All Orders</h3>
                         <button 
                            onClick={() => setIsAddOrderOpen(true)}
                            className="flex items-center gap-1 bg-primary text-white px-3 py-1.5 rounded-lg text-sm font-bold hover:bg-amber-700 transition-colors shadow-lg shadow-primary/20"
                        >
                            <Plus size={16} /> Add Order
                         </button>
                    </div>
                    
                    <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
                        {['All', 'Active', 'Completed'].map((filter) => (
                             <button 
                                key={filter}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setOrderFilter(filter as any);
                                }}
                                className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${
                                    orderFilter === filter 
                                    ? 'bg-white text-gray-900 shadow-sm' 
                                    : 'text-gray-500 hover:text-gray-700'
                                }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>
                
                <table className="w-full text-left">
                    <thead className="bg-gray-50">
                        <tr className="text-gray-500 text-xs uppercase tracking-wider">
                            <th className="py-4 pl-6">Order ID</th>
                            <th className="py-4">Items</th>
                            <th className="py-4">Customer</th>
                            <th className="py-4">Total</th>
                            <th className="py-4">Status</th>
                            <th className="py-4 pr-6 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {currentOrders.map((order, idx) => (
                            <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                <td className="py-4 pl-6 font-bold text-gray-900">{order.id}</td>
                                <td className="py-4 text-sm text-gray-600 max-w-xs truncate">
                                    {Array.isArray(order.items) 
                                        ? order.items.map(i => `${i.qty}x ${i.name}`).join(', ') 
                                        : order.items}
                                </td>
                                <td className="py-4 text-sm text-gray-900">{order.customer}</td>
                                <td className="py-4 font-bold text-gray-900">${order.total.toFixed(2)}</td>
                                <td className="py-4">
                                    <select 
                                        className={`text-xs font-bold px-2 py-1 rounded border-none outline-none cursor-pointer focus:ring-2 focus:ring-offset-1 focus:ring-primary/20 ${
                                            order.status === 'Delivered' ? 'text-green-700 bg-green-50' :
                                            order.status === 'Processing' ? 'text-blue-700 bg-blue-50' :
                                            order.status === 'Pending' ? 'text-yellow-700 bg-yellow-50' :
                                            'text-red-700 bg-red-50'
                                        }`} 
                                        value={order.status}
                                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Processing">Processing</option>
                                        <option value="Out for Delivery">Out for Delivery</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </td>
                                <td className="py-4 pr-6 text-right relative">
                                    <button 
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setOpenActionId(openActionId === order.id ? null : order.id);
                                        }}
                                        className={`p-2 rounded-full transition-colors ${openActionId === order.id ? 'bg-gray-200 text-gray-900' : 'text-gray-400 hover:text-primary hover:bg-gray-100'}`}
                                    >
                                        <MoreVertical size={18}/>
                                    </button>
                                    
                                    {openActionId === order.id && (
                                        <div className="absolute right-6 top-10 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden animate-fade-in origin-top-right">
                                            <button 
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedOrder(order);
                                                    setOpenActionId(null);
                                                }}
                                                className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 text-gray-700 font-medium border-b border-gray-50 flex items-center gap-2"
                                            >
                                                <FileText size={16} /> View Details
                                            </button>
                                            <button 
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handlePrintInvoice(order);
                                                }}
                                                className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 text-gray-700 font-medium border-b border-gray-50 flex items-center gap-2"
                                            >
                                                <Printer size={16} /> Print Invoice
                                            </button>
                                            <button 
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDeleteOrder(order.id);
                                                }}
                                                className="w-full text-left px-4 py-3 text-sm hover:bg-red-50 text-red-600 font-medium flex items-center gap-2"
                                            >
                                                <Trash2 size={16} /> Delete Order
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    };

    const SettingsView = () => (
        <div className="space-y-6 animate-fade-in pb-12">
            <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div>
                    <h3 className="text-2xl font-bold text-gray-900">Settings</h3>
                    <p className="text-gray-500 text-sm">Manage your restaurant configuration</p>
                </div>
                <button className="bg-gray-900 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-800 transition-colors shadow-lg shadow-gray-900/20">
                    <Save size={18} /> Save All Changes
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Restaurant Profile Card */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                     <h4 className="font-bold text-gray-900 mb-6 flex items-center gap-2 text-lg">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><ShoppingBag size={20}/></div>
                        Restaurant Details
                    </h4>
                    <div className="space-y-5">
                         <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Restaurant Name</label>
                            <input 
                                type="text" 
                                value={settings.restaurantName}
                                onChange={(e) => setSettings({...settings, restaurantName: e.target.value})}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary font-medium"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Address</label>
                            <div className="relative">
                                <input 
                                    type="text" 
                                    value={settings.address}
                                    onChange={(e) => setSettings({...settings, address: e.target.value})}
                                    className="w-full px-4 py-3 pl-11 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary font-medium"
                                />
                                <Globe size={18} className="absolute left-4 top-3.5 text-gray-400"/>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Contact Phone</label>
                                <input 
                                    type="text" 
                                    value={settings.phone}
                                    onChange={(e) => setSettings({...settings, phone: e.target.value})}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary font-medium"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Admin Email</label>
                                <input 
                                    type="email" 
                                    value={settings.email}
                                    onChange={(e) => setSettings({...settings, email: e.target.value})}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary font-medium"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Financial Config Card */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-6 flex items-center gap-2 text-lg">
                        <div className="p-2 bg-green-50 text-green-600 rounded-lg"><DollarSign size={20}/></div>
                        Financial Configuration
                    </h4>
                    <div className="grid grid-cols-2 gap-5">
                         <div className="col-span-2">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Currency</label>
                            <select 
                                value={settings.currency}
                                onChange={(e) => setSettings({...settings, currency: e.target.value})}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary font-medium"
                            >
                                <option>USD ($)</option>
                                <option>EUR (€)</option>
                                <option>INR (₹)</option>
                                <option>GBP (£)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Tax Rate (%)</label>
                            <input 
                                type="number" 
                                value={settings.taxRate}
                                onChange={(e) => setSettings({...settings, taxRate: parseFloat(e.target.value)})}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary font-medium"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Delivery Fee</label>
                            <input 
                                type="number" 
                                value={settings.deliveryFee}
                                onChange={(e) => setSettings({...settings, deliveryFee: parseFloat(e.target.value)})}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary font-medium"
                            />
                        </div>
                    </div>
                </div>

                {/* System Preferences */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-6 flex items-center gap-2 text-lg">
                         <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Settings size={20}/></div>
                         System Preferences
                    </h4>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <div>
                                <p className="font-bold text-gray-900 text-sm">Accept Online Orders</p>
                                <p className="text-xs text-gray-500 mt-0.5">Toggle to pause/resume incoming orders</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    className="sr-only peer" 
                                    checked={settings.acceptingOrders}
                                    onChange={() => setSettings({...settings, acceptingOrders: !settings.acceptingOrders})}
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <div>
                                <p className="font-bold text-gray-900 text-sm">Auto-Print Receipts</p>
                                <p className="text-xs text-gray-500 mt-0.5">Send orders to kitchen printer automatically</p>
                            </div>
                             <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    className="sr-only peer" 
                                    checked={settings.autoPrint}
                                    onChange={() => setSettings({...settings, autoPrint: !settings.autoPrint})}
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <div>
                                <p className="font-bold text-gray-900 text-sm">Sound Alerts</p>
                                <p className="text-xs text-gray-500 mt-0.5">Play notification sound for new orders</p>
                            </div>
                             <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    className="sr-only peer" 
                                    checked={settings.soundAlerts}
                                    onChange={() => setSettings({...settings, soundAlerts: !settings.soundAlerts})}
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                    </div>
                </div>

                 {/* Security */}
                 <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-6 flex items-center gap-2 text-lg">
                        <div className="p-2 bg-red-50 text-red-600 rounded-lg"><Shield size={20}/></div>
                        Account Security
                    </h4>
                    <div className="space-y-4">
                        <button className="w-full text-left px-4 py-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-sm font-bold flex justify-between items-center group text-gray-700">
                             <span className="flex items-center gap-3"><Lock size={18} className="text-gray-400"/> Change Admin Password</span>
                             <ArrowRight size={16} className="text-gray-400 group-hover:text-gray-900 transition-colors"/>
                        </button>
                        <button className="w-full text-left px-4 py-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-sm font-bold flex justify-between items-center group text-gray-700">
                             <span className="flex items-center gap-3"><Users size={18} className="text-gray-400"/> Manage Staff Access</span>
                             <ArrowRight size={16} className="text-gray-400 group-hover:text-gray-900 transition-colors"/>
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );

    const MenuView = () => (
        <div className="space-y-6 animate-fade-in">
             <div className="flex justify-between items-center">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input 
                        type="text" 
                        placeholder="Search menu items..." 
                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
                    />
                </div>
                <button 
                    onClick={() => setIsAddMenuModalOpen(true)}
                    className="bg-primary text-white px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-amber-700 transition-colors shadow-lg shadow-primary/20"
                >
                    <Plus size={20} /> Add Item
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {menuItems.map((item) => (
                    <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-lg transition-all">
                        <div className="h-40 relative">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 bg-white rounded-full shadow-md text-gray-700 hover:text-primary"><Edit2 size={16}/></button>
                                <button onClick={() => handleDeleteMenuItem(item.id)} className="p-2 bg-white rounded-full shadow-md text-gray-700 hover:text-red-500"><Trash2 size={16}/></button>
                            </div>
                            <div className="absolute bottom-2 left-2">
                                <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-gray-900 shadow-sm">
                                    {item.category}
                                </span>
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-gray-900 truncate flex-1 pr-2">{item.name}</h4>
                                <span className="font-bold text-primary">${item.price.toFixed(2)}</span>
                            </div>
                            <p className="text-xs text-gray-500 mb-4 line-clamp-2 min-h-[32px]">{item.description}</p>
                            <div className="flex justify-between items-center pt-3 border-t border-gray-50">
                                <div className="flex gap-1">
                                    <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 font-medium">★ {item.rating}</span>
                                    {item.spicyLevel !== undefined && (
                                        <span className={`text-xs px-2 py-1 rounded font-medium ${item.spicyLevel > 0 ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-400'}`}>
                                            Spice: {item.spicyLevel}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    const ReservationsView = () => (
         <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in">
             <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-900">Table Reservations</h3>
                <button 
                    onClick={() => setIsAddReservationOpen(true)}
                    className="flex items-center gap-2 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-sm font-bold hover:bg-gray-800 transition-colors shadow-lg shadow-gray-900/10"
                >
                    <Plus size={16} /> Add Reservation
                </button>
            </div>
            <table className="w-full text-left">
                <thead className="bg-gray-50">
                    <tr className="text-gray-500 text-xs uppercase tracking-wider">
                        <th className="py-4 pl-6">Guest Name</th>
                        <th className="py-4">Date</th>
                        <th className="py-4">Time</th>
                        <th className="py-4">Guests</th>
                        <th className="py-4">Status</th>
                        <th className="py-4 pr-6 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {reservations.map((res) => (
                        <tr key={res.id} className="hover:bg-gray-50">
                            <td className="py-4 pl-6 font-bold text-gray-900">{res.name}</td>
                            <td className="py-4 text-sm text-gray-600">{res.date}</td>
                            <td className="py-4 text-sm text-gray-600">{res.time}</td>
                            <td className="py-4 text-sm text-gray-600"><span className="flex items-center gap-1"><Users size={14}/> {res.guests}</span></td>
                            <td className="py-4">
                                <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                                    res.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                }`}>
                                    {res.status}
                                </span>
                            </td>
                            <td className="py-4 pr-6 text-right flex justify-end gap-2">
                                <button className="p-1.5 text-green-600 hover:bg-green-50 rounded"><CheckCircle size={18}/></button>
                                <button className="p-1.5 text-red-600 hover:bg-red-50 rounded"><XCircle size={18}/></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-900 text-white fixed h-full z-20 flex flex-col">
                <div className="p-6 border-b border-gray-800">
                    <h2 className="text-2xl font-serif font-bold text-primary tracking-tighter">Swaad <span className="text-white text-xs tracking-normal font-sans bg-gray-800 px-2 py-0.5 rounded ml-1">Admin</span></h2>
                </div>
                
                <nav className="flex-1 p-4 space-y-2">
                    <SidebarItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
                    <SidebarItem id="orders" icon={Package} label="Orders" />
                    <SidebarItem id="kitchen" icon={ChefHat} label="Kitchen" />
                    <SidebarItem id="menu" icon={UtensilsCrossed} label="Menu" />
                    <SidebarItem id="reservations" icon={CalendarRange} label="Reservations" />
                    <SidebarItem id="settings" icon={Settings} label="Settings" />
                </nav>

                <div className="p-4 border-t border-gray-800">
                     <button 
                        onClick={() => navigate('/')}
                        className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-gray-800 hover:text-red-300 rounded-xl transition-all"
                     >
                        <LogOut size={20} />
                        <span>Exit Panel</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                {/* Header */}
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-serif font-bold text-gray-900 capitalize">{activeTab}</h1>
                        <p className="text-gray-500 text-sm">Welcome back, Admin</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-sm font-bold text-gray-700">System Online</span>
                        </div>
                        <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold">A</div>
                    </div>
                </header>

                {/* Content Render */}
                {activeTab === 'dashboard' && <DashboardView />}
                {activeTab === 'kitchen' && <KitchenView />}
                {activeTab === 'menu' && <MenuView />}
                {activeTab === 'orders' && <OrdersView />}
                {activeTab === 'reservations' && <ReservationsView />}
                {activeTab === 'settings' && <SettingsView />}
            </main>

            {/* --- Modals --- */}
            
            {/* Add Order Modal */}
            {isAddOrderOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsAddOrderOpen(false)} />
                    <div className="bg-white rounded-2xl w-full max-w-2xl z-10 overflow-hidden shadow-2xl animate-fade-in-up">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-gray-900">Create New Order</h3>
                            <button onClick={() => setIsAddOrderOpen(false)} className="text-gray-500 hover:text-red-500"><XCircle size={24} /></button>
                        </div>
                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Customer Name</label>
                                    <input 
                                        type="text" 
                                        value={newOrderCustomer}
                                        onChange={(e) => setNewOrderCustomer(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                        placeholder="e.g. Jane Doe"
                                    />
                                </div>
                                <div className="border-t border-gray-100 pt-4">
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Add Menu Item</label>
                                    <div className="flex gap-2">
                                        <select 
                                            value={selectedMenuItemId}
                                            onChange={(e) => setSelectedMenuItemId(e.target.value)}
                                            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary text-sm"
                                        >
                                            {menuItems.map(item => (
                                                <option key={item.id} value={item.id}>{item.name} - ${item.price.toFixed(2)}</option>
                                            ))}
                                        </select>
                                        <button 
                                            onClick={handleAddItemToNewOrder}
                                            className="bg-gray-900 text-white px-3 py-2 rounded-lg font-bold hover:bg-gray-800"
                                        >
                                            Add
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 rounded-xl p-4 flex flex-col">
                                <h4 className="font-bold text-sm text-gray-900 mb-3">Order Summary</h4>
                                <div className="flex-1 overflow-y-auto space-y-2 mb-4 max-h-[200px]">
                                    {newOrderItems.length === 0 ? (
                                        <p className="text-gray-400 text-sm text-center py-4">No items added</p>
                                    ) : (
                                        newOrderItems.map((entry, idx) => (
                                            <div key={idx} className="flex justify-between items-center bg-white p-2 rounded shadow-sm text-sm">
                                                <span>{entry.qty}x {entry.item.name}</span>
                                                <div className="flex items-center gap-3">
                                                    <span className="font-bold">${(entry.item.price * entry.qty).toFixed(2)}</span>
                                                    <button onClick={() => handleRemoveItemFromNewOrder(entry.item.id)} className="text-red-400 hover:text-red-600"><Trash2 size={14}/></button>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                                <div className="mt-auto border-t border-gray-200 pt-3 flex justify-between items-center font-bold text-lg">
                                    <span>Total:</span>
                                    <span>${newOrderItems.reduce((sum, i) => sum + (i.item.price * i.qty), 0).toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
                            <button onClick={() => setIsAddOrderOpen(false)} className="px-6 py-2 border border-gray-200 rounded-lg font-bold hover:bg-gray-50">Cancel</button>
                            <button onClick={handleSubmitNewOrder} className="px-6 py-2 bg-primary text-white rounded-lg font-bold hover:bg-amber-700">Create Order</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Menu Item Modal (Redesigned) */}
             {isAddMenuModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsAddMenuModalOpen(false)} />
                    <div className="bg-white rounded-3xl w-full max-w-4xl z-10 overflow-hidden shadow-2xl animate-fade-in-up flex flex-col md:flex-row max-h-[90vh]">
                        {/* Form Side */}
                        <div className="flex-1 p-8 overflow-y-auto">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">Add New Dish</h3>
                                    <p className="text-gray-500 text-sm">Fill in the details to add to menu.</p>
                                </div>
                                <button onClick={() => setIsAddMenuModalOpen(false)} className="md:hidden text-gray-500 hover:text-red-500"><XCircle size={24} /></button>
                            </div>
                            <form onSubmit={handleAddMenuItem} className="space-y-5">
                                 <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Item Name</label>
                                    <input 
                                        type="text" 
                                        required
                                        value={newMenuItemData.name}
                                        onChange={(e) => setNewMenuItemData({...newMenuItemData, name: e.target.value})}
                                        placeholder="e.g. Royal Butter Chicken"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-medium"
                                    />
                                </div>
                                 <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Description</label>
                                    <textarea 
                                        required
                                        rows={3}
                                        value={newMenuItemData.description}
                                        onChange={(e) => setNewMenuItemData({...newMenuItemData, description: e.target.value})}
                                        placeholder="Describe the flavors and ingredients..."
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-medium resize-none"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Price ($)</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-3.5 text-gray-400 font-bold">$</span>
                                            <input 
                                                type="number" 
                                                required
                                                step="0.01"
                                                min="0"
                                                value={newMenuItemData.price}
                                                onChange={(e) => setNewMenuItemData({...newMenuItemData, price: e.target.value})}
                                                placeholder="0.00"
                                                className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-medium"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Category</label>
                                        <div className="relative">
                                            <select 
                                                value={newMenuItemData.category}
                                                onChange={(e) => setNewMenuItemData({...newMenuItemData, category: e.target.value})}
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-medium appearance-none"
                                            >
                                                {Object.values(Category).map(cat => (
                                                    <option key={cat} value={cat}>{cat}</option>
                                                ))}
                                            </select>
                                            <MoreVertical className="absolute right-4 top-3.5 text-gray-400 pointer-events-none rotate-90" size={16} />
                                        </div>
                                    </div>
                                </div>
                                 <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Image URL</label>
                                    <div className="flex gap-2">
                                        <input 
                                            type="url" 
                                            value={newMenuItemData.image}
                                            onChange={(e) => setNewMenuItemData({...newMenuItemData, image: e.target.value})}
                                            placeholder="https://..."
                                            className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-medium"
                                        />
                                        <div className="p-3 bg-gray-100 rounded-xl text-gray-500">
                                            <ImageIcon size={20} />
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Spice Level (0-3)</label>
                                    <div className="flex gap-4 items-center bg-gray-50 p-3 rounded-xl border border-gray-200">
                                        {[0, 1, 2, 3].map((level) => (
                                            <label key={level} className="flex items-center gap-2 cursor-pointer">
                                                <input 
                                                    type="radio" 
                                                    name="spiceLevel"
                                                    checked={newMenuItemData.spicyLevel === level}
                                                    onChange={() => setNewMenuItemData({...newMenuItemData, spicyLevel: level})}
                                                    className="text-primary focus:ring-primary"
                                                />
                                                <span className="text-sm font-bold text-gray-600 flex items-center gap-1">
                                                    {level} {level > 0 && <Flame size={12} className={level === 3 ? "text-red-600" : "text-orange-400"} fill="currentColor" />}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-4 flex gap-3">
                                    <button type="button" onClick={() => setIsAddMenuModalOpen(false)} className="flex-1 px-6 py-3 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 text-gray-700">Cancel</button>
                                    <button type="submit" className="flex-1 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-amber-700 shadow-lg shadow-primary/30">Save Item</button>
                                </div>
                            </form>
                        </div>

                        {/* Preview Side */}
                        <div className="hidden md:block w-80 bg-gray-50 p-8 border-l border-gray-100 flex flex-col items-center justify-center relative">
                            <button onClick={() => setIsAddMenuModalOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-red-500"><XCircle size={28} /></button>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Live Preview</h4>
                            
                            {/* Card Preview */}
                            <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-[260px]">
                                <div className="h-40 bg-gray-200 relative">
                                    {newMenuItemData.image ? (
                                        <img src={newMenuItemData.image} alt="Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                                            <ImageIcon size={40} />
                                        </div>
                                    )}
                                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-gray-800 shadow-sm">
                                        <Star size={10} className="text-yellow-500 fill-current" /> 5.0
                                    </div>
                                </div>
                                <div className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-gray-900 truncate text-sm">{newMenuItemData.name || 'Item Name'}</h4>
                                        <span className="font-bold text-primary text-sm">${Number(newMenuItemData.price).toFixed(2)}</span>
                                    </div>
                                    <p className="text-xs text-gray-500 mb-3 line-clamp-2 h-8">{newMenuItemData.description || 'Description will appear here...'}</p>
                                    <div className="flex gap-2">
                                        <span className="text-[10px] bg-gray-100 px-2 py-1 rounded text-gray-600">{newMenuItemData.category}</span>
                                        {newMenuItemData.spicyLevel > 0 && (
                                            <span className="text-[10px] bg-red-50 text-red-600 px-2 py-1 rounded flex items-center gap-1">
                                                <Flame size={10} fill="currentColor"/> {newMenuItemData.spicyLevel}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Reservation Modal */}
            {isAddReservationOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsAddReservationOpen(false)} />
                    <div className="bg-white rounded-2xl w-full max-w-md z-10 overflow-hidden shadow-2xl animate-fade-in-up">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="text-xl font-bold text-gray-900">New Reservation</h3>
                            <button onClick={() => setIsAddReservationOpen(false)} className="text-gray-500 hover:text-red-500"><XCircle size={24} /></button>
                        </div>
                        <form onSubmit={handleAddReservation} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Guest Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                    <input 
                                        type="text" 
                                        required
                                        value={newReservation.name}
                                        onChange={(e) => setNewReservation({...newReservation, name: e.target.value})}
                                        className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-medium"
                                        placeholder="Enter guest name"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                        <input 
                                            type="date" 
                                            required
                                            value={newReservation.date}
                                            onChange={(e) => setNewReservation({...newReservation, date: e.target.value})}
                                            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-medium text-sm"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Time</label>
                                    <div className="relative">
                                        <Clock className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                        <input 
                                            type="time" 
                                            required
                                            value={newReservation.time}
                                            onChange={(e) => setNewReservation({...newReservation, time: e.target.value})}
                                            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-medium text-sm"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Guests</label>
                                    <div className="relative">
                                        <Users className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                        <select 
                                            value={newReservation.guests}
                                            onChange={(e) => setNewReservation({...newReservation, guests: parseInt(e.target.value)})}
                                            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-medium appearance-none"
                                        >
                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                                                <option key={num} value={num}>{num} People</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Status</label>
                                    <select 
                                        value={newReservation.status}
                                        onChange={(e) => setNewReservation({...newReservation, status: e.target.value})}
                                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-medium appearance-none"
                                    >
                                        <option value="Confirmed">Confirmed</option>
                                        <option value="Pending">Pending</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button type="button" onClick={() => setIsAddReservationOpen(false)} className="flex-1 px-4 py-3 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 text-gray-700">Cancel</button>
                                <button type="submit" className="flex-1 px-4 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 shadow-lg">Add Booking</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Order Details Modal */}
            {selectedOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedOrder(null)} />
                    <div className="bg-white rounded-2xl w-full max-w-lg z-10 overflow-hidden shadow-2xl animate-fade-in-up">
                         <div className="bg-gray-900 p-6 flex justify-between items-start text-white">
                            <div>
                                <p className="text-sm text-gray-400 uppercase font-bold tracking-wider">Order Details</p>
                                <h3 className="text-2xl font-serif font-bold">{selectedOrder.id}</h3>
                                <p className="text-sm text-primary font-bold mt-1">{selectedOrder.time}</p>
                            </div>
                            <button onClick={() => setSelectedOrder(null)} className="p-1 bg-white/10 rounded-full hover:bg-white/20"><XCircle size={24} /></button>
                        </div>
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-100">
                                <div>
                                    <h4 className="font-bold text-gray-900">{selectedOrder.customer}</h4>
                                    <p className="text-sm text-gray-500">{selectedOrder.email}</p>
                                    <p className="text-sm text-gray-500">{selectedOrder.phone}</p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                                    selectedOrder.status === 'Delivered' ? 'bg-green-50 text-green-700 border-green-100' : 
                                    selectedOrder.status === 'Processing' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-yellow-50 text-yellow-700 border-yellow-100'
                                }`}>
                                    {selectedOrder.status}
                                </span>
                            </div>
                            
                            <h5 className="text-xs font-bold text-gray-400 uppercase mb-3">Items Ordered</h5>
                            <div className="space-y-3 mb-6 bg-gray-50 p-4 rounded-xl">
                                {Array.isArray(selectedOrder.items) ? selectedOrder.items.map((item: any, idx: number) => (
                                    <div key={idx} className="flex justify-between text-sm">
                                        <span className="text-gray-800"><span className="font-bold">{item.qty}x</span> {item.name}</span>
                                        <span className="font-medium text-gray-900">${((item.price || 0) * item.qty).toFixed(2)}</span>
                                    </div>
                                )) : <p className="text-sm text-gray-600">{selectedOrder.items}</p>}
                                {selectedOrder.notes && (
                                    <div className="pt-2 mt-2 border-t border-gray-200 text-xs text-orange-600 italic">
                                        Note: {selectedOrder.notes}
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-between items-center text-xl font-bold text-gray-900">
                                <span>Total Amount</span>
                                <span>${selectedOrder.total.toFixed(2)}</span>
                            </div>

                            <div className="mt-8 grid grid-cols-2 gap-3">
                                <button onClick={() => handlePrintInvoice(selectedOrder)} className="flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl font-bold text-gray-700 hover:bg-gray-50">
                                    <Printer size={18} /> Print
                                </button>
                                <button onClick={() => setSelectedOrder(null)} className="py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800">
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPage;