import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  LogOut, 
  Package, 
  MapPin, 
  Settings, 
  User as UserIcon, 
  Calendar, 
  Truck,
  CheckCircle,
  ChefHat,
  Home,
  Briefcase,
  Plus,
  Trash2,
  Edit2,
  Bell,
  Lock,
  X,
  CreditCard,
  Star,
  Shield,
  Camera,
  Mail,
  Phone
} from 'lucide-react';
import { Order } from '../types';

// Mock Data for Orders
const MOCK_ORDERS: Order[] = [
  {
    id: '#ORD-1102',
    date: 'Today, 2:30 PM',
    items: '1x Pani Puri, 1x Masala Chai',
    total: 12.99,
    status: 'Out for Delivery'
  },
  {
    id: '#ORD-9921',
    date: 'Nov 02, 2023',
    items: '1x Hyderabadi Biryani (Family)',
    total: 32.00,
    status: 'Delivered'
  },
  {
    id: '#ORD-7782',
    date: 'Oct 24, 2023',
    items: '2x Butter Chicken, 2x Naan, 1x Mango Lassi',
    total: 45.50,
    status: 'Delivered'
  },
  {
    id: '#ORD-6651',
    date: 'Sep 12, 2023',
    items: '1x Veg Thali Deluxe',
    total: 18.50,
    status: 'Delivered'
  }
];

// Mock Data for Addresses
const MOCK_ADDRESSES = [
  { id: 1, type: 'Home', address: '123 Spice Garden, Flavor Street, NY 10001', isDefault: true },
  { id: 2, type: 'Work', address: 'Tech Park, Building 4, Floor 2, NY 10005', isDefault: false },
  { id: 3, type: 'Parents', address: '45 Heritage Lane, Old Town, NY 10012', isDefault: false }
];

const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'personal' | 'orders' | 'addresses' | 'settings'>('personal');
  const [trackingOrder, setTrackingOrder] = useState<Order | null>(null);

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const renderOrderTrackingModal = () => {
    if (!trackingOrder) return null;

    const steps = [
        { icon: <CreditCard size={18} />, title: 'Order Confirmed', time: '2:30 PM', completed: true },
        { icon: <ChefHat size={18} />, title: 'Preparing', time: '2:45 PM', completed: true },
        { icon: <Truck size={18} />, title: 'Out for Delivery', time: '3:10 PM', completed: true },
        { icon: <CheckCircle size={18} />, title: 'Delivered', time: 'Est. 3:30 PM', completed: false },
    ];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => setTrackingOrder(null)} />
            <div className="bg-white rounded-[2rem] w-full max-w-md p-0 relative z-10 animate-fade-in-up shadow-2xl overflow-hidden">
                <div className="bg-gray-900 p-6 flex justify-between items-start">
                    <div>
                        <h3 className="text-xl font-bold text-white">Track Order</h3>
                        <p className="text-sm text-gray-400 mt-1">{trackingOrder.id}</p>
                    </div>
                    <button onClick={() => setTrackingOrder(null)} className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-8">
                    <div className="relative pl-8 space-y-8 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                        {steps.map((step, idx) => (
                            <div key={idx} className="relative">
                                <div className={`absolute -left-[43px] w-10 h-10 rounded-full border-4 border-white flex items-center justify-center transition-all duration-500 z-10 ${step.completed ? 'bg-green-500 text-white shadow-lg shadow-green-200 scale-100' : 'bg-gray-100 text-gray-400 scale-90'}`}>
                                    {step.icon}
                                </div>
                                <div className={`transition-all duration-500 ${step.completed ? 'opacity-100 translate-x-0' : 'opacity-40 translate-x-2'}`}>
                                    <h4 className="font-bold text-gray-900 text-sm">{step.title}</h4>
                                    <p className="text-xs text-gray-500 mt-0.5">{step.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-100">
                        <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                            <div className="w-12 h-12 bg-white rounded-full overflow-hidden shadow-sm p-0.5 border border-gray-100">
                                <img src="https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=100&q=80" alt="Driver" className="w-full h-full object-cover rounded-full"/>
                            </div>
                            <div className="flex-1">
                                 <p className="font-bold text-sm text-gray-900">Ravi Kumar</p>
                                 <p className="text-xs text-gray-500">Your Delivery Partner</p>
                            </div>
                            <button className="p-2.5 bg-primary text-white rounded-xl hover:bg-amber-700 transition-colors shadow-lg shadow-primary/30">
                                <Truck size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
        case 'orders':
            return (
                <div className="animate-fade-in">
                    <div className="flex justify-between items-end mb-6">
                        <div>
                             <h3 className="text-2xl font-serif font-bold text-gray-900">Order History</h3>
                             <p className="text-gray-500 text-sm">Track past and active orders</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {MOCK_ORDERS.map((order) => (
                          <div key={order.id} className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col">
                              <div className="flex justify-between items-start mb-4">
                                  <div className="flex items-center gap-3">
                                      <div className="w-12 h-12 bg-orange-50 text-primary rounded-2xl flex items-center justify-center">
                                          <Package size={24} />
                                      </div>
                                      <div>
                                          <span className="font-bold text-lg text-gray-900 block">{order.id}</span>
                                          <span className="text-xs text-gray-500">{order.date}</span>
                                      </div>
                                  </div>
                                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                                      order.status === 'Delivered' ? 'bg-green-50 text-green-700 border-green-100' : 
                                      order.status === 'Out for Delivery' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-yellow-50 text-yellow-700 border-yellow-100'
                                  }`}>
                                      {order.status}
                                  </span>
                              </div>
                              
                              <div className="bg-gray-50 rounded-xl p-4 mb-4 flex-1">
                                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">{order.items}</p>
                              </div>

                              <div className="flex items-center justify-between pt-2">
                                  <span className="font-bold text-xl text-gray-900">${order.total.toFixed(2)}</span>
                                  {(order.status === 'Out for Delivery' || order.status === 'Processing') ? (
                                      <button 
                                          onClick={() => setTrackingOrder(order)}
                                          className="px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-primary transition-all shadow-lg shadow-gray-900/10 flex items-center gap-2"
                                      >
                                          <Truck size={16} /> Track
                                      </button>
                                  ) : (
                                     <button className="text-primary font-bold text-sm hover:underline">View Receipt</button>
                                  )}
                              </div>
                          </div>
                      ))}
                    </div>
                </div>
            );
        
        case 'addresses':
            return (
                <div className="animate-fade-in">
                    <div className="flex justify-between items-center mb-6">
                         <div>
                             <h3 className="text-2xl font-serif font-bold text-gray-900">Addresses</h3>
                             <p className="text-gray-500 text-sm">Manage your delivery locations</p>
                        </div>
                        <button className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-primary transition-colors shadow-lg shadow-gray-900/20">
                            <Plus size={18} /> <span className="hidden sm:inline">Add New</span>
                        </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {MOCK_ADDRESSES.map((addr) => (
                            <div key={addr.id} className={`p-6 rounded-3xl border transition-all relative group flex flex-col justify-between h-full ${addr.isDefault ? 'border-primary bg-white shadow-lg shadow-primary/5' : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-lg'}`}>
                                <div>
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-lg ${addr.type === 'Home' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
                                                {addr.type === 'Home' ? <Home size={20} /> : <Briefcase size={20} />}
                                            </div>
                                            <span className="font-bold text-lg text-gray-900">{addr.type}</span>
                                        </div>
                                        {addr.isDefault && (
                                            <span className="text-[10px] font-bold bg-primary text-white px-2 py-1 rounded-md uppercase tracking-wide">Default</span>
                                        )}
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-6 font-medium">{addr.address}</p>
                                </div>
                                
                                <div className="flex items-center gap-3 border-t border-gray-100 pt-4 opacity-60 group-hover:opacity-100 transition-opacity">
                                    <button className="text-xs font-bold text-gray-900 hover:text-primary flex items-center gap-1.5 transition-colors">
                                        <Edit2 size={14} /> Edit
                                    </button>
                                    <div className="w-px h-3 bg-gray-300"></div>
                                    <button className="text-xs font-bold text-red-500 hover:text-red-700 flex items-center gap-1.5 transition-colors">
                                        <Trash2 size={14} /> Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                         <button className="border-2 border-dashed border-gray-300 rounded-3xl p-6 flex flex-col items-center justify-center text-gray-400 hover:border-primary hover:text-primary hover:bg-orange-50/50 transition-all min-h-[200px] group">
                            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3 group-hover:bg-white group-hover:shadow-md transition-all">
                                <Plus size={24} />
                            </div>
                            <span className="font-bold text-sm">Add New Address</span>
                        </button>
                    </div>
                </div>
            );

        case 'settings':
            return (
                <div className="animate-fade-in max-w-4xl">
                    <div className="mb-8">
                         <h3 className="text-2xl font-serif font-bold text-gray-900">Settings</h3>
                         <p className="text-gray-500 text-sm">Manage preferences and security</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                          <h4 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <Bell size={20} className="text-primary"/> Notifications
                          </h4>
                          <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-gray-900">Order Updates</p>
                                    <p className="text-xs text-gray-500">Get status alerts</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" defaultChecked />
                                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                                </label>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-gray-900">Promotions</p>
                                    <p className="text-xs text-gray-500">Daily offers</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" />
                                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                                </label>
                            </div>
                          </div>
                      </div>

                      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                          <h4 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <Shield size={20} className="text-primary"/> Security
                          </h4>
                          <div className="space-y-4">
                              <button className="w-full text-left px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-sm font-medium flex justify-between items-center group">
                                <span>Change Password</span>
                                <Edit2 size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-500"/>
                              </button>
                              <button className="w-full text-left px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-sm font-medium flex justify-between items-center group">
                                <span>Two-Factor Auth</span>
                                <span className="text-xs bg-gray-200 px-2 py-1 rounded">Off</span>
                              </button>
                          </div>
                      </div>
                    </div>
                </div>
            );

        case 'personal':
        default:
            return (
                 <div className="animate-fade-in max-w-5xl">
                    <div className="flex justify-between items-end mb-6">
                         <div>
                             <h3 className="text-2xl font-serif font-bold text-gray-900">Personal Info</h3>
                             <p className="text-gray-500 text-sm">Manage your personal details</p>
                        </div>
                        <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors">
                            <Edit2 size={16} /> Edit
                        </button>
                    </div>

                    <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-6">
                            <div className="group">
                                <div className="flex items-center gap-2 mb-2 text-gray-400">
                                   <UserIcon size={16} />
                                   <label className="text-xs font-bold uppercase tracking-wider">Full Name</label>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 font-bold text-gray-900 text-lg">
                                    {user.name}
                                </div>
                            </div>
                            <div className="group">
                                <div className="flex items-center gap-2 mb-2 text-gray-400">
                                   <Mail size={16} />
                                   <label className="text-xs font-bold uppercase tracking-wider">Email</label>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 font-bold text-gray-900 text-lg">
                                    {user.email}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                             <div className="group">
                                <div className="flex items-center gap-2 mb-2 text-gray-400">
                                   <Phone size={16} />
                                   <label className="text-xs font-bold uppercase tracking-wider">Phone</label>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 font-bold text-gray-900 text-lg">
                                    {user.phone}
                                </div>
                            </div>
                            <div className="group">
                                <div className="flex items-center gap-2 mb-2 text-gray-400">
                                   <Calendar size={16} />
                                   <label className="text-xs font-bold uppercase tracking-wider">Member Since</label>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 font-bold text-gray-900 text-lg">
                                    {user.joinDate}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* 1. Immersive Header Cover */}
      <div className="h-80 relative overflow-hidden group">
         <img 
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop" 
            alt="Cover" 
            className="w-full h-full object-cover"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent"></div>
         
         <button className="absolute top-24 right-8 bg-black/30 backdrop-blur-md text-white p-2 rounded-full hover:bg-black/50 transition-colors opacity-0 group-hover:opacity-100">
            <Camera size={20} />
         </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 -mt-32 pb-12">
        
        {/* 2. Floating Profile Header */}
        <div className="flex flex-col md:flex-row items-end gap-6 mb-8">
            {/* Avatar */}
            <div className="relative group">
                <div className="w-40 h-40 rounded-full border-[6px] border-white shadow-2xl overflow-hidden bg-white">
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                </div>
                <button className="absolute bottom-2 right-2 bg-gray-900 text-white p-2 rounded-full border-4 border-white shadow-md hover:bg-primary transition-colors">
                    <Camera size={16} />
                </button>
            </div>

            {/* Info */}
            <div className="flex-1 pb-4 text-center md:text-left">
                <h1 className="text-4xl font-serif font-bold text-white mb-2 drop-shadow-md">{user.name}</h1>
                <div className="flex items-center justify-center md:justify-start gap-4 text-gray-200 text-sm font-medium">
                    <span className="flex items-center gap-1"><MapPin size={14} /> New York, USA</span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                    <span>Joined {user.joinDate}</span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pb-4">
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-5 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-xl font-bold hover:bg-white/20 transition-all"
                >
                    <LogOut size={18} /> Sign Out
                </button>
            </div>
        </div>

        {/* 3. Stats & Navigation Bar */}
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-2 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 sticky top-24 z-30 border border-gray-100">
            {/* Horizontal Tabs */}
            <div className="flex overflow-x-auto w-full md:w-auto p-1 gap-1 hide-scrollbar">
                {[
                    { id: 'personal', label: 'Personal Info', icon: UserIcon },
                    { id: 'orders', label: 'My Orders', icon: Package },
                    { id: 'addresses', label: 'Addresses', icon: MapPin },
                    { id: 'settings', label: 'Settings', icon: Settings },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                            activeTab === tab.id 
                            ? 'bg-gray-900 text-white shadow-lg shadow-gray-900/20' 
                            : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                    >
                        <tab.icon size={18} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Mini Stats (Desktop) */}
            <div className="hidden md:flex items-center gap-8 px-6 border-l border-gray-100">
                <div className="text-center">
                    <span className="block font-black text-xl text-gray-900">12</span>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Orders</span>
                </div>
                <div className="text-center">
                    <span className="block font-black text-xl text-gray-900 flex items-center gap-1">4.9 <Star size={12} fill="currentColor" className="text-yellow-400"/></span>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Rating</span>
                </div>
            </div>
        </div>

        {/* 4. Main Content Area */}
        <div className="min-h-[400px]">
            {renderContent()}
        </div>

      </div>
      
      {/* Modals */}
      {renderOrderTrackingModal()}
    </div>
  );
};

export default ProfilePage;