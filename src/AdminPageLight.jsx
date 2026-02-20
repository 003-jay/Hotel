// Light mode optimized admin page - replace AdminPage.jsx with this content

import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getInventory, resetInventory, cancelBooking } from './roomInventory'
import { useTheme } from './context/ThemeContext'
import BrandLogo from './components/BrandLogo'
import LiveChat from './components/LiveChat'
import ThemeToggle from './components/ThemeToggle'
import AIReviewAnalyzer from './components/AIReviewAnalyzer'

function AdminPage() {
    const navigate = useNavigate()
    const [inventory, setInventory] = useState({})
    const [bookings, setBookings] = useState([])
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('dashboard')
    const [filters, setFilters] = useState({ date: '', room: '', status: '' })
    const [selectedBooking, setSelectedBooking] = useState(null)
    const [rooms, setRooms] = useState([])
    const [showRoomModal, setShowRoomModal] = useState(false)
    const [editingRoom, setEditingRoom] = useState(null)
    const [roomForm, setRoomForm] = useState({
        name: '',
        price: '',
        size: '',
        bedType: '',
        description: '',
        images: [''],
        features: [''],
        available: true,
        totalUnits: 1
    })
    const [messages, setMessages] = useState([])
    const [selectedMessage, setSelectedMessage] = useState(null)
    const [replyText, setReplyText] = useState('')
    const [hotelSettings, setHotelSettings] = useState({
        name: 'AKINAVIC Hotel',
        address: '123 Ocean Drive, Miami Beach, FL 33139',
        phone: '+1 (555) 123-4567',
        checkInTime: '3:00 PM',
        checkOutTime: '11:00 AM'
    })
    const [staff, setStaff] = useState([])
    const [maintenanceRequests, setMaintenanceRequests] = useState([])
    const [inventoryItems, setInventoryItems] = useState([])
    const [promotions, setPromotions] = useState([])
    
    const totalRooms = rooms.length
    const bookedRooms = totalRooms - Object.values(inventory).reduce((acc, curr) => acc + curr, 0)
    const { isDark, colors } = useTheme()

    // Initialize data
    useEffect(() => {
        const sampleRooms = [
            { id: 0, name: 'Standard Room', price: '$149.99', size: '25 m²', bedType: 'Queen Bed', description: 'Comfortable standard room with modern amenities', images: ['/api/placeholder/400/300'], features: ['WiFi', 'AC', 'TV'], available: true, totalUnits: 10 },
            { id: 1, name: 'Deluxe Room', price: '$199.99', size: '35 m²', bedType: 'King Bed', description: 'Spacious deluxe room with premium amenities', images: ['/api/placeholder/400/300'], features: ['WiFi', 'AC', 'TV', 'Mini Bar'], available: true, totalUnits: 6 },
            { id: 2, name: 'Executive Suite', price: '$349.99', size: '55 m²', bedType: 'King Bed', description: 'Executive suite with separate living area', images: ['/api/placeholder/400/300'], features: ['Living Area', 'WiFi', 'AC', 'TV', 'Mini Bar', 'Work Desk'], available: true, totalUnits: 3 },
            { id: 3, name: 'Presidential Suite', price: '$599.99', size: '85 m²', bedType: 'King Bed', description: 'Presidential suite with ultimate luxury', images: ['/api/placeholder/400/300'], features: ['Ocean View', 'Balcony', 'Jacuzzi', 'WiFi', 'AC', 'TV', 'Mini Bar'], available: true, totalUnits: 1 }
        ]
        setRooms(sampleRooms)

        const sampleStaff = [
            { id: 1, name: 'John Manager', role: 'General Manager', department: 'Management', email: 'john@hotel.com', phone: '+1-555-0101', status: 'active', shift: 'Day', salary: '$75000' },
            { id: 2, name: 'Sarah Front', role: 'Front Desk Agent', department: 'Reception', email: 'sarah@hotel.com', phone: '+1-555-0102', status: 'active', shift: 'Night', salary: '$35000' },
            { id: 3, name: 'Mike Clean', role: 'Housekeeping Supervisor', department: 'Housekeeping', email: 'mike@hotel.com', phone: '+1-555-0103', status: 'active', shift: 'Day', salary: '$42000' }
        ]
        setStaff(sampleStaff)

        const sampleMaintenance = [
            { id: 1, room: 'Room 101', issue: 'AC not working', priority: 'high', status: 'pending', reportedBy: 'Guest', date: '2025-01-14', assignedTo: 'Mike Tech' },
            { id: 2, room: 'Room 205', issue: 'Leaky faucet', priority: 'medium', status: 'in-progress', reportedBy: 'Housekeeping', date: '2025-01-13', assignedTo: 'John Plumber' }
        ]
        setMaintenanceRequests(sampleMaintenance)

        const sampleInventory = [
            { id: 1, item: 'Towels', category: 'Linens', stock: 150, minStock: 50, unit: 'pieces', cost: '$12', supplier: 'Linen Co' },
            { id: 2, item: 'Shampoo Bottles', category: 'Amenities', stock: 75, minStock: 25, unit: 'bottles', cost: '$8', supplier: 'Beauty Supply' },
            { id: 3, item: 'Toilet Paper', category: 'Supplies', stock: 200, minStock: 100, unit: 'rolls', cost: '$2', supplier: 'Paper Plus' }
        ]
        setInventoryItems(sampleInventory)

        const samplePromotions = [
            { id: 1, name: 'Weekend Getaway', discount: '25%', code: 'WEEKEND25', validFrom: '2025-01-15', validTo: '2025-03-15', status: 'active', usage: 45 },
            { id: 2, name: 'Honeymoon Special', discount: '$100', code: 'HONEY100', validFrom: '2025-01-01', validTo: '2025-12-31', status: 'active', usage: 12 }
        ]
        setPromotions(samplePromotions)

        const savedSettings = localStorage.getItem('hotelSettings')
        if (savedSettings) {
            setHotelSettings(JSON.parse(savedSettings))
        }
    }, [])

    useEffect(() => {
        const isLoggedIn = localStorage.getItem('isAdminLoggedIn')
        if (!isLoggedIn) {
            navigate('/admin-login')
            return
        }
        loadData()
    }, [])

    const loadData = () => {
        const currentInventory = getInventory()
        setInventory(currentInventory)
        const storedBookings = JSON.parse(localStorage.getItem('hotelBookings') || '[]')
        setBookings(storedBookings)
    }

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('isAdminLoggedIn')
            navigate('/admin-login')
        }
    }

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'bookings', label: 'Bookings', icon: '📋' },
        { id: 'rooms', label: 'Rooms', icon: '🏨' },
        { id: 'customers', label: 'Customers', icon: '👥' },
        { id: 'staff', label: 'Staff', icon: '👨💼' },
        { id: 'maintenance', label: 'Maintenance', icon: '🔧' },
        { id: 'inventory', label: 'Inventory', icon: '📦' },
        { id: 'marketing', label: 'Marketing', icon: '📢' },
        { id: 'messages', label: 'Messages', icon: '💬' },
        { id: 'reports', label: 'Reports', icon: '📈' },
        { id: 'ai-insights', label: 'AI Insights', icon: '🤖' },
        { id: 'settings', label: 'Settings', icon: '⚙️' }
    ]

    const renderContent = () => {
        switch(activeSection) {
            case 'staff':
                return (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className={`text-3xl font-black ${
                                isDark ? 'text-white' : 'text-gray-900'
                            }`}>👨💼 Staff Management</h2>
                            <button className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 shadow-lg ${
                                isDark 
                                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700' 
                                    : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800'
                            }`}>
                                + Add Staff Member
                            </button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className={`p-6 rounded-2xl border shadow-lg ${
                                isDark 
                                    ? 'bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-400/30' 
                                    : 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm font-semibold mb-1 ${
                                            isDark ? 'text-blue-400' : 'text-blue-600'
                                        }`}>Total Staff</h3>
                                        <p className={`text-3xl font-black ${
                                            isDark ? 'text-white' : 'text-gray-900'
                                        }`}>{staff.length}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">👥</div>
                                </div>
                            </div>
                            <div className={`p-6 rounded-2xl border shadow-lg ${
                                isDark 
                                    ? 'bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-400/30' 
                                    : 'bg-gradient-to-br from-green-50 to-green-100 border-green-200'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm font-semibold mb-1 ${
                                            isDark ? 'text-green-400' : 'text-green-600'
                                        }`}>Active Staff</h3>
                                        <p className={`text-3xl font-black ${
                                            isDark ? 'text-white' : 'text-gray-900'
                                        }`}>{staff.filter(s => s.status === 'active').length}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">✅</div>
                                </div>
                            </div>
                            <div className={`p-6 rounded-2xl border shadow-lg ${
                                isDark 
                                    ? 'bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-400/30' 
                                    : 'bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm font-semibold mb-1 ${
                                            isDark ? 'text-purple-400' : 'text-purple-600'
                                        }`}>Departments</h3>
                                        <p className={`text-3xl font-black ${
                                            isDark ? 'text-white' : 'text-gray-900'
                                        }`}>{new Set(staff.map(s => s.department)).size}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">🏢</div>
                                </div>
                            </div>
                        </div>
                        
                        <div className={`backdrop-blur-md rounded-2xl border overflow-hidden shadow-lg ${
                            isDark 
                                ? 'bg-slate-800/50 border-slate-700/50' 
                                : 'bg-white/80 border-gray-200'
                        }`}>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className={isDark ? 'bg-slate-900/50' : 'bg-gray-50'}>
                                        <tr className={`text-sm ${
                                            isDark ? 'text-gray-400' : 'text-gray-600'
                                        }`}>
                                            <th className="p-4 text-left font-semibold">Employee</th>
                                            <th className="p-4 text-left font-semibold">Role & Department</th>
                                            <th className="p-4 text-left font-semibold">Contact</th>
                                            <th className="p-4 text-left font-semibold">Schedule</th>
                                            <th className="p-4 text-left font-semibold">Status</th>
                                            <th className="p-4 text-left font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {staff.map(member => (
                                            <tr key={member.id} className={`border-t transition-colors ${
                                                isDark 
                                                    ? 'border-slate-700/50 hover:bg-slate-700/30' 
                                                    : 'border-gray-200 hover:bg-gray-50'
                                            }`}>
                                                <td className="p-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                                                            {member.name.split(' ').map(n => n[0]).join('')}
                                                        </div>
                                                        <div>
                                                            <div className={`font-bold ${
                                                                isDark ? 'text-white' : 'text-gray-900'
                                                            }`}>{member.name}</div>
                                                            <div className={`text-sm ${
                                                                isDark ? 'text-gray-400' : 'text-gray-500'
                                                            }`}>ID: {member.id}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="p-4">
                                                    <div className={`font-semibold ${
                                                        isDark ? 'text-white' : 'text-gray-900'
                                                    }`}>{member.role}</div>
                                                    <div className={`text-sm ${
                                                        isDark ? 'text-blue-400' : 'text-blue-600'
                                                    }`}>{member.department}</div>
                                                </td>
                                                <td className="p-4">
                                                    <div className={`text-sm ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>{member.email}</div>
                                                    <div className={`text-sm ${
                                                        isDark ? 'text-gray-400' : 'text-gray-500'
                                                    }`}>{member.phone}</div>
                                                </td>
                                                <td className="p-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                        member.shift === 'Day' 
                                                            ? (isDark ? 'bg-yellow-500/20 text-yellow-400' : 'bg-yellow-100 text-yellow-700')
                                                            : (isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700')
                                                    }`}>
                                                        {member.shift} Shift
                                                    </span>
                                                </td>
                                                <td className="p-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                        isDark ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-700'
                                                    }`}>
                                                        {member.status}
                                                    </span>
                                                </td>
                                                <td className="p-4">
                                                    <div className="flex gap-2">
                                                        <button className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                                                            isDark 
                                                                ? 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30' 
                                                                : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                                        }`}>Edit</button>
                                                        <button className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                                                            isDark 
                                                                ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                                                                : 'bg-red-100 text-red-700 hover:bg-red-200'
                                                        }`}>Remove</button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )
            default:
                return (
                    <div>
                        <h1 className={`text-4xl font-black mb-8 ${
                            isDark ? 'text-white' : 'text-gray-900'
                        }`}>Dashboard Overview</h1>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            <div className={`p-6 rounded-xl border shadow-lg ${
                                isDark 
                                    ? 'bg-slate-800/50 border-blue-400/20' 
                                    : 'bg-white border-blue-200'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm mb-1 ${
                                            isDark ? 'text-gray-400' : 'text-gray-600'
                                        }`}>Total Bookings</h3>
                                        <p className={`text-3xl font-bold ${
                                            isDark ? 'text-blue-400' : 'text-blue-600'
                                        }`}>{bookings.length}</p>
                                    </div>
                                    <span className="text-4xl opacity-20">📋</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="mb-8">
                            <h3 className={`text-2xl font-bold mb-6 ${
                                isDark ? 'text-white' : 'text-gray-900'
                            }`}>⚡ Quick Actions</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                <button
                                    onClick={() => setActiveSection('staff')}
                                    className={`group p-6 border rounded-2xl transition-all duration-300 text-left transform hover:scale-105 ${
                                        isDark 
                                            ? 'bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-400/30 hover:border-purple-400/60 hover:from-purple-500/20 hover:to-pink-500/20' 
                                            : 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 hover:border-purple-300 hover:from-purple-100 hover:to-pink-100'
                                    }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                            👨💼
                                        </div>
                                        <div>
                                            <h4 className={`font-bold text-lg ${
                                                isDark ? 'text-white' : 'text-gray-900'
                                            }`}>Staff Management</h4>
                                            <p className={`text-sm ${
                                                isDark ? 'text-purple-400' : 'text-purple-600'
                                            }`}>Manage employees</p>
                                        </div>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                )
        }
    }

    return (
        <div className={`min-h-screen ${
            isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'
        }`}>
            {/* Header */}
            <header className={`relative z-50 border-b ${
                isDark 
                    ? 'bg-slate-900 border-amber-400/20' 
                    : 'bg-blue-800 border-blue-200'
            }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        <div onClick={() => navigate('/')} className="cursor-pointer hover:opacity-80 transition-opacity duration-300">
                            <BrandLogo size="default" />
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <ThemeToggle />
                            <span className="hidden sm:block text-amber-400 font-bold text-sm">ADMIN PANEL</span>
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex">
                {/* Sidebar */}
                <div className={`hidden lg:flex w-64 flex-col border-r ${
                    isDark 
                        ? 'bg-slate-900 border-amber-400/20' 
                        : 'bg-white border-blue-200'
                }`}>
                    {/* Logo */}
                    <div className={`p-6 border-b ${
                        isDark ? 'border-amber-400/20' : 'border-blue-200'
                    }`}>
                        <div onClick={() => navigate('/')} className="cursor-pointer hover:opacity-80 transition-opacity duration-300 flex items-center gap-2">
                            <BrandLogo size="default" />
                            <span className={`text-sm font-bold ${
                                isDark ? 'text-amber-400' : 'text-blue-600'
                            }`}>ADMIN</span>
                        </div>
                    </div>
                    
                    {/* Menu Items */}
                    <nav className="flex-1 p-4">
                        <ul className="space-y-2">
                            {menuItems.map((item) => (
                                <li key={item.id}>
                                    <button
                                        onClick={() => setActiveSection(item.id)}
                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                                            activeSection === item.id 
                                                ? (isDark 
                                                    ? 'bg-amber-400/20 text-amber-400 border border-amber-400/50' 
                                                    : 'bg-blue-100 text-blue-700 border border-blue-300'
                                                  )
                                                : (isDark 
                                                    ? 'text-gray-400 hover:bg-slate-800 hover:text-white' 
                                                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                                  )
                                        }`}
                                    >
                                        <span className="text-lg">{item.icon}</span>
                                        <span className="font-medium">{item.label}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    
                    {/* Logout */}
                    <div className={`p-4 border-t ${
                        isDark ? 'border-amber-400/20' : 'border-blue-200'
                    }`}>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors bg-red-500/20 text-red-400 border border-red-400/50 hover:bg-red-500/30"
                        >
                            <span className="text-lg">🚪</span>
                            <span className="font-medium">Logout</span>
                        </button>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-4 lg:p-8">
                    {renderContent()}
                </div>
            </div>
            
            <LiveChat />
        </div>
    )
}

export default AdminPage