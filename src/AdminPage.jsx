import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getInventory, resetInventory, cancelBooking } from './roomInventory'
import { useTheme } from './context/ThemeContext'
import BrandLogo from './components/BrandLogo'
import LiveChat from './components/LiveChat'
import ThemeToggle from './components/ThemeToggle'
import AIReviewAnalyzer from './components/AIReviewAnalyzer'
import { getUserActivities, getActivityCounters } from './utils/userTracking'

function AdminPage() {
    const navigate = useNavigate()
    const [inventory, setInventory] = useState({})
    const [bookings, setBookings] = useState([])
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('dashboard')
    const [userActivities, setUserActivities] = useState([])
    const [activityCounters, setActivityCounters] = useState({ guests: 0, signups: 0, logins: 0 })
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
    const [showStaffModal, setShowStaffModal] = useState(false)
    const [editingStaff, setEditingStaff] = useState(null)
    const [staffForm, setStaffForm] = useState({
        name: '',
        role: '',
        department: '',
        email: '',
        phone: '',
        status: 'active',
        shift: 'Day',
        salary: ''
    })
    const [maintenanceRequests, setMaintenanceRequests] = useState([])
    const [inventoryItems, setInventoryItems] = useState([])
    const [promotions, setPromotions] = useState([])
    const [scrollPositions, setScrollPositions] = useState({})
    const [staffFilter, setStaffFilter] = useState('all')
    const [showPromotionModal, setShowPromotionModal] = useState(false)
    const [editingPromotion, setEditingPromotion] = useState(null)
    const [promotionForm, setPromotionForm] = useState({
        name: '',
        discount: '',
        code: '',
        validFrom: '',
        validTo: '',
        status: 'active',
        usage: 0,
        maxUsage: '',
        description: ''
    })
    const [showInventoryModal, setShowInventoryModal] = useState(false)
    const [editingInventoryItem, setEditingInventoryItem] = useState(null)
    const [inventoryForm, setInventoryForm] = useState({
        item: '',
        category: '',
        stock: '',
        minStock: '',
        unit: '',
        cost: '',
        supplier: ''
    })
    const [showMaintenanceModal, setShowMaintenanceModal] = useState(false)
    const [editingMaintenanceRequest, setEditingMaintenanceRequest] = useState(null)
    const [maintenanceForm, setMaintenanceForm] = useState({
        room: '',
        issue: '',
        priority: 'medium',
        status: 'pending',
        reportedBy: '',
        assignedTo: '',
        description: ''
    })
    const [notifications, setNotifications] = useState({
        emailBookings: true,
        smsMaintenace: true,
        lowInventory: true
    })
    const [showPasswordModal, setShowPasswordModal] = useState(false)
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    })
    
    const totalRooms = rooms.length
    const bookedRooms = totalRooms - Object.values(inventory).reduce((acc, curr) => acc + curr, 0)
    const { isDark, colors } = useTheme()

    // Initialize rooms with sample data
    useEffect(() => {
        const sampleRooms = [
            { id: 0, name: 'Standard Room', price: '$149.99', size: '25 m²', bedType: 'Queen Bed', description: 'Comfortable standard room with modern amenities', images: ['/api/placeholder/400/300'], features: ['WiFi', 'AC', 'TV'], available: true, totalUnits: 10 },
            { id: 1, name: 'Standard Twin Room', price: '$159.99', size: '28 m²', bedType: 'Twin Beds', description: 'Twin bed room perfect for friends or colleagues', images: ['/api/placeholder/400/300'], features: ['WiFi', 'AC', 'TV'], available: true, totalUnits: 8 },
            { id: 2, name: 'Deluxe Room', price: '$199.99', size: '35 m²', bedType: 'King Bed', description: 'Spacious deluxe room with premium amenities', images: ['/api/placeholder/400/300'], features: ['WiFi', 'AC', 'TV', 'Mini Bar'], available: true, totalUnits: 6 },
            { id: 3, name: 'Deluxe Ocean View', price: '$249.99', size: '40 m²', bedType: 'King Bed', description: 'Deluxe room with stunning ocean views', images: ['/api/placeholder/400/300'], features: ['Ocean View', 'WiFi', 'AC', 'TV', 'Mini Bar'], available: true, totalUnits: 4 },
            { id: 4, name: 'Deluxe Garden View', price: '$229.99', size: '38 m²', bedType: 'King Bed', description: 'Deluxe room overlooking beautiful gardens', images: ['/api/placeholder/400/300'], features: ['Garden View', 'WiFi', 'AC', 'TV', 'Mini Bar'], available: true, totalUnits: 5 },
            { id: 5, name: 'Executive Suite', price: '$349.99', size: '55 m²', bedType: 'King Bed', description: 'Executive suite with separate living area', images: ['/api/placeholder/400/300'], features: ['Living Area', 'WiFi', 'AC', 'TV', 'Mini Bar', 'Work Desk'], available: true, totalUnits: 3 },
            { id: 6, name: 'Deluxe Suite', price: '$399.99', size: '65 m²', bedType: 'King Bed', description: 'Luxurious suite with premium amenities', images: ['/api/placeholder/400/300'], features: ['Ocean View', 'Balcony', 'WiFi', 'AC', 'TV', 'Mini Bar'], available: true, totalUnits: 2 },
            { id: 7, name: 'Presidential Suite', price: '$599.99', size: '85 m²', bedType: 'King Bed', description: 'Presidential suite with ultimate luxury', images: ['/api/placeholder/400/300'], features: ['Ocean View', 'Balcony', 'Jacuzzi', 'WiFi', 'AC', 'TV', 'Mini Bar'], available: true, totalUnits: 1 },
            { id: 8, name: 'Honeymoon Suite', price: '$499.99', size: '70 m²', bedType: 'King Bed', description: 'Romantic suite perfect for couples', images: ['/api/placeholder/400/300'], features: ['Ocean View', 'Balcony', 'Jacuzzi', 'WiFi', 'AC', 'TV', 'Mini Bar', 'Rose Petals'], available: true, totalUnits: 2 },
            { id: 9, name: 'Royal Presidential Villa', price: '$999.99', size: '120 m²', bedType: 'King Bed', description: 'Ultimate luxury villa with private amenities', images: ['/api/placeholder/400/300'], features: ['Private Pool', 'Ocean View', 'Butler Service', 'WiFi', 'AC', 'TV', 'Mini Bar'], available: true, totalUnits: 1 },
            { id: 10, name: 'Oceanfront Palace Villa', price: '$1299.99', size: '150 m²', bedType: 'King Bed', description: 'Exclusive oceanfront villa with unparalleled luxury', images: ['/api/placeholder/400/300'], features: ['Private Beach', 'Private Pool', 'Butler Service', 'WiFi', 'AC', 'TV', 'Mini Bar'], available: true, totalUnits: 1 },
            { id: 11, name: 'Signature Penthouse Villa', price: '$1599.99', size: '200 m²', bedType: 'King Bed', description: 'The ultimate penthouse experience with panoramic views', images: ['/api/placeholder/400/300'], features: ['Panoramic View', 'Private Pool', 'Helipad', 'Butler Service', 'WiFi', 'AC', 'TV', 'Mini Bar'], available: true, totalUnits: 1 }
        ]
        setRooms(sampleRooms)

        // Sample messages
        const sampleMessages = [
            {
                id: 'MSG001',
                customerName: 'John Smith',
                email: 'john@email.com',
                phone: '+1-555-0123',
                subject: 'Room Availability Inquiry',
                message: 'Hi, I would like to know if you have any ocean view rooms available for next weekend?',
                timestamp: '2025-01-14 10:30 AM',
                type: 'contact_form',
                status: 'pending',
                replies: []
            },
            {
                id: 'MSG002',
                customerName: 'Sarah Johnson',
                email: 'sarah@email.com',
                phone: '+1-555-0124',
                subject: 'AI Chat Session',
                message: 'Customer used AI chatbot for room recommendations and pricing',
                timestamp: '2025-01-14 02:15 PM',
                type: 'ai_chat',
                status: 'completed',
                chatLog: [
                    { sender: 'customer', message: 'I need a room for 2 people with ocean view', time: '2:15 PM' },
                    { sender: 'ai', message: 'I recommend our Deluxe Ocean View room for $249.99/night. Would you like to see more details?', time: '2:15 PM' },
                    { sender: 'customer', message: 'Yes, please show me the amenities', time: '2:16 PM' },
                    { sender: 'ai', message: 'The room includes: Ocean View, WiFi, AC, TV, Mini Bar, and is 40 m². Would you like to book?', time: '2:16 PM' }
                ],
                replies: []
            },
            {
                id: 'MSG003',
                customerName: 'Mike Wilson',
                email: 'mike@email.com',
                phone: '+1-555-0125',
                subject: 'Booking Modification Request',
                message: 'I need to change my check-in date from Jan 20 to Jan 22. Is this possible?',
                timestamp: '2025-01-13 04:45 PM',
                type: 'contact_form',
                status: 'replied',
                replies: [
                    { text: 'Hello Mike, yes we can accommodate your date change. I\'ve updated your booking to check-in on Jan 22. You\'ll receive a confirmation email shortly.', timestamp: '2025-01-13 05:30 PM', admin: 'Admin' }
                ]
            }
        ]
        // Load messages from localStorage
        loadMessages()

        // Sample staff data
        const sampleStaff = [
            { id: 1, name: 'John Manager', role: 'General Manager', department: 'Management', email: 'john@hotel.com', phone: '+1-555-0101', status: 'active', shift: 'Day', salary: '$75000' },
            { id: 2, name: 'Sarah Front', role: 'Front Desk Agent', department: 'Reception', email: 'sarah@hotel.com', phone: '+1-555-0102', status: 'active', shift: 'Night', salary: '$35000' },
            { id: 3, name: 'Mike Clean', role: 'Housekeeping Supervisor', department: 'Housekeeping', email: 'mike@hotel.com', phone: '+1-555-0103', status: 'active', shift: 'Day', salary: '$42000' },
            { id: 4, name: 'Lisa Inactive', role: 'Receptionist', department: 'Reception', email: 'lisa@hotel.com', phone: '+1-555-0104', status: 'inactive', shift: 'Day', salary: '$30000' },
            { id: 5, name: 'Tom Leave', role: 'Maintenance Tech', department: 'Maintenance', email: 'tom@hotel.com', phone: '+1-555-0105', status: 'on-leave', shift: 'Day', salary: '$38000' }
        ]
        setStaff(sampleStaff)

        // Sample maintenance requests
        const sampleMaintenance = [
            { id: 1, room: 'Room 101', issue: 'AC not working', priority: 'high', status: 'pending', reportedBy: 'Guest', date: '2025-01-14', assignedTo: 'Mike Tech' },
            { id: 2, room: 'Room 205', issue: 'Leaky faucet', priority: 'medium', status: 'in-progress', reportedBy: 'Housekeeping', date: '2025-01-13', assignedTo: 'John Plumber' }
        ]
        setMaintenanceRequests(sampleMaintenance)

        // Sample inventory
        const sampleInventory = [
            { id: 1, item: 'Towels', category: 'Linens', stock: 150, minStock: 50, unit: 'pieces', cost: '$12', supplier: 'Linen Co' },
            { id: 2, item: 'Shampoo Bottles', category: 'Amenities', stock: 75, minStock: 25, unit: 'bottles', cost: '$8', supplier: 'Beauty Supply' },
            { id: 3, item: 'Toilet Paper', category: 'Supplies', stock: 200, minStock: 100, unit: 'rolls', cost: '$2', supplier: 'Paper Plus' }
        ]
        setInventoryItems(sampleInventory)

        // Sample promotions
        const samplePromotions = [
            { id: 1, name: 'Weekend Getaway', discount: '25%', code: 'WEEKEND25', validFrom: '2025-01-15', validTo: '2025-03-15', status: 'active', usage: 45 },
            { id: 2, name: 'Honeymoon Special', discount: '$100', code: 'HONEY100', validFrom: '2025-01-01', validTo: '2025-12-31', status: 'active', usage: 12 }
        ]
        setPromotions(samplePromotions)

        // Load hotel settings
        const savedSettings = localStorage.getItem('hotelSettings')
        if (savedSettings) {
            setHotelSettings(JSON.parse(savedSettings))
        }
    }, [])

    useEffect(() => {
        // Check if admin is logged in
        const isLoggedIn = localStorage.getItem('isAdminLoggedIn')
        if (!isLoggedIn) {
            navigate('/admin-login')
            return
        }
        loadData()
        loadMessages()
        loadUserActivities()
    }, [])

    const loadUserActivities = () => {
        setUserActivities(getUserActivities())
        setActivityCounters(getActivityCounters())
    }

    const loadMessages = () => {
        const storedMessages = JSON.parse(localStorage.getItem('hotelMessages') || '[]')
        setMessages(storedMessages)
    }

    const loadData = () => {
        // Load Inventory
        const currentInventory = getInventory()
        setInventory(currentInventory)

        // Load Bookings
        const storedBookings = JSON.parse(localStorage.getItem('hotelBookings') || '[]')
        setBookings(storedBookings)
    }

    const handleUpdateInventory = (roomId, change) => {
        const newInventory = { ...inventory }
        newInventory[roomId] = Math.max(0, (newInventory[roomId] || 0) + change)
        setInventory(newInventory)
        localStorage.setItem('roomInventory', JSON.stringify(newInventory))
    }

    const handleResetInventory = () => {
        if (window.confirm('Are you sure you want to reset all room inventory to default values? This will NOT delete booking records.')) {
            resetInventory()
            setInventory(getInventory())
            alert('Inventory has been reset! Booking history remains intact.')
        }
    }

    const handleReleaseRoom = (booking) => {
        if (window.confirm(`Release room "${booking.roomName}" back to inventory? This will NOT delete the booking record.`)) {
            const success = cancelBooking(parseInt(booking.roomId))
            if (success) {
                setInventory(getInventory())
                alert('Room released back to inventory successfully!')
            } else {
                alert('Could not release room. Inventory might already be full.')
            }
        }
    }

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('isAdminLoggedIn')
            navigate('/admin-login')
        }
    }

    const saveScrollPosition = (section) => {
        setScrollPositions(prev => ({
            ...prev,
            [section]: window.scrollY
        }))
    }

    const restoreScrollPosition = (section) => {
        const position = scrollPositions[section] || 0
        setTimeout(() => window.scrollTo(0, position), 100)
    }

    const navigateToSection = (newSection) => {
        saveScrollPosition(activeSection)
        setActiveSection(newSection)
        if (newSection === 'dashboard') {
            restoreScrollPosition('dashboard')
        } else {
            window.scrollTo(0, 0)
        }
    }

    const goBackToDashboard = () => {
        setActiveSection('dashboard')
        restoreScrollPosition('dashboard')
    }

    const unreadMessages = messages.filter(msg => msg.status === 'unread' || msg.status === 'pending').length

    // Staff management functions
    const handleAddStaff = () => {
        setEditingStaff(null)
        setStaffForm({
            name: '',
            role: '',
            department: '',
            email: '',
            phone: '',
            status: 'active',
            shift: 'Day',
            salary: ''
        })
        setShowStaffModal(true)
    }

    const handleEditStaff = (member) => {
        setEditingStaff(member)
        setStaffForm(member)
        setShowStaffModal(true)
    }

    const handleSaveStaff = () => {
        const staffData = {
            ...staffForm,
            id: editingStaff?.id || Math.max(...staff.map(s => s.id), 0) + 1
        }

        if (editingStaff) {
            setStaff(staff.map(member => member.id === editingStaff.id ? staffData : member))
        } else {
            setStaff([...staff, staffData])
        }
        setShowStaffModal(false)
    }

    const handleDeleteStaff = (staffId) => {
        if (window.confirm('Are you sure you want to remove this staff member?')) {
            setStaff(staff.filter(member => member.id !== staffId))
        }
    }

    const updateStaffField = (field, value) => {
        setStaffForm(prev => ({ ...prev, [field]: value }))
    }

    // Promotion management functions
    const handleAddPromotion = () => {
        setEditingPromotion(null)
        setPromotionForm({
            name: '',
            discount: '',
            code: '',
            validFrom: '',
            validTo: '',
            status: 'active',
            usage: 0,
            maxUsage: '',
            description: ''
        })
        setShowPromotionModal(true)
    }

    const handleEditPromotion = (promotion) => {
        setEditingPromotion(promotion)
        setPromotionForm(promotion)
        setShowPromotionModal(true)
    }

    const handleSavePromotion = () => {
        const promotionData = {
            ...promotionForm,
            id: editingPromotion?.id || Math.max(...promotions.map(p => p.id), 0) + 1,
            usage: editingPromotion?.usage || 0
        }

        if (editingPromotion) {
            setPromotions(promotions.map(promo => promo.id === editingPromotion.id ? promotionData : promo))
        } else {
            setPromotions([...promotions, promotionData])
        }
        setShowPromotionModal(false)
    }

    const handleDeletePromotion = (promotionId) => {
        if (window.confirm('Are you sure you want to delete this promotion?')) {
            setPromotions(promotions.filter(promo => promo.id !== promotionId))
        }
    }

    const updatePromotionField = (field, value) => {
        setPromotionForm(prev => ({ ...prev, [field]: value }))
    }

    // Inventory management functions
    const handleAddInventoryItem = () => {
        setEditingInventoryItem(null)
        setInventoryForm({
            item: '',
            category: '',
            stock: '',
            minStock: '',
            unit: '',
            cost: '',
            supplier: ''
        })
        setShowInventoryModal(true)
    }

    const handleEditInventoryItem = (item) => {
        setEditingInventoryItem(item)
        setInventoryForm(item)
        setShowInventoryModal(true)
    }

    const handleSaveInventoryItem = () => {
        const itemData = {
            ...inventoryForm,
            id: editingInventoryItem?.id || Math.max(...inventoryItems.map(i => i.id), 0) + 1,
            stock: parseInt(inventoryForm.stock) || 0,
            minStock: parseInt(inventoryForm.minStock) || 0
        }

        if (editingInventoryItem) {
            setInventoryItems(inventoryItems.map(item => item.id === editingInventoryItem.id ? itemData : item))
        } else {
            setInventoryItems([...inventoryItems, itemData])
        }
        setShowInventoryModal(false)
    }

    const handleDeleteInventoryItem = (itemId) => {
        if (window.confirm('Are you sure you want to delete this inventory item?')) {
            setInventoryItems(inventoryItems.filter(item => item.id !== itemId))
        }
    }

    const updateInventoryField = (field, value) => {
        setInventoryForm(prev => ({ ...prev, [field]: value }))
    }

    // Maintenance management functions
    const handleAddMaintenanceRequest = () => {
        setEditingMaintenanceRequest(null)
        setMaintenanceForm({
            room: '',
            issue: '',
            priority: 'medium',
            status: 'pending',
            reportedBy: '',
            assignedTo: '',
            description: ''
        })
        setShowMaintenanceModal(true)
    }

    const handleEditMaintenanceRequest = (request) => {
        setEditingMaintenanceRequest(request)
        setMaintenanceForm(request)
        setShowMaintenanceModal(true)
    }

    const handleSaveMaintenanceRequest = () => {
        const requestData = {
            ...maintenanceForm,
            id: editingMaintenanceRequest?.id || Math.max(...maintenanceRequests.map(r => r.id), 0) + 1,
            date: editingMaintenanceRequest?.date || new Date().toISOString().split('T')[0]
        }

        if (editingMaintenanceRequest) {
            setMaintenanceRequests(maintenanceRequests.map(req => req.id === editingMaintenanceRequest.id ? requestData : req))
        } else {
            setMaintenanceRequests([...maintenanceRequests, requestData])
        }
        setShowMaintenanceModal(false)
    }

    const handleDeleteMaintenanceRequest = (requestId) => {
        if (window.confirm('Are you sure you want to delete this maintenance request?')) {
            setMaintenanceRequests(maintenanceRequests.filter(req => req.id !== requestId))
        }
    }

    const updateMaintenanceField = (field, value) => {
        setMaintenanceForm(prev => ({ ...prev, [field]: value }))
    }

    const handleNotificationChange = (field) => {
        setNotifications(prev => ({ ...prev, [field]: !prev[field] }))
    }

    const handlePasswordChange = () => {
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            alert('New passwords do not match!')
            return
        }
        if (passwordForm.newPassword.length < 6) {
            alert('Password must be at least 6 characters long!')
            return
        }
        alert('Password changed successfully!')
        setShowPasswordModal(false)
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    }

    const handleExportData = () => {
        const exportData = {
            bookings,
            rooms,
            staff,
            inventory: inventoryItems,
            maintenance: maintenanceRequests,
            promotions,
            settings: hotelSettings,
            exportDate: new Date().toISOString()
        }
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `hotel-data-${new Date().toISOString().split('T')[0]}.json`
        a.click()
    }

    const handleBackupSystem = () => {
        localStorage.setItem('hotelBackup', JSON.stringify({
            bookings,
            rooms,
            staff,
            inventoryItems,
            maintenanceRequests,
            promotions,
            hotelSettings,
            notifications,
            backupDate: new Date().toISOString()
        }))
        alert('System backup created successfully!')
    }

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'bookings', label: 'Bookings', icon: '📋' },
        { id: 'rooms', label: 'Rooms', icon: '🏨' },
        { id: 'customers', label: 'Customers', icon: '👥' },
        { id: 'staff', label: 'Staff', icon: '👨‍💼' },
        { id: 'maintenance', label: 'Maintenance', icon: '🔧' },
        { id: 'inventory', label: 'Inventory', icon: '📦' },
        { id: 'marketing', label: 'Marketing', icon: '📢' },
        { id: 'messages', label: 'Messages', icon: '💬', badge: unreadMessages },
        { id: 'reports', label: 'Reports', icon: '📈' },
        { id: 'ai-insights', label: 'AI Insights', icon: '🤖' },
        { id: 'settings', label: 'Settings', icon: '⚙️' }
    ]

    const renderContent = () => {
        switch(activeSection) {
            case 'bookings':
                const filteredBookings = bookings.filter(booking => {
                    if (filters.date && booking?.checkIn !== filters.date) return false
                    if (filters.room && !booking?.roomName?.toLowerCase().includes(filters.room.toLowerCase())) return false
                    if (filters.status) {
                        const today = new Date().toISOString().split('T')[0]
                        const isActive = booking?.checkIn <= today && booking?.checkOut > today
                        const isPending = booking?.checkIn > today
                        const isCompleted = booking?.checkOut <= today
                        if (filters.status === 'active' && !isActive) return false
                        if (filters.status === 'pending' && !isPending) return false
                        if (filters.status === 'completed' && !isCompleted) return false
                    }
                    return true
                })
                
                return (
                    <div className="w-full max-w-full overflow-hidden">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                            <div className="flex items-center gap-4 min-w-0">
                                <button
                                    onClick={goBackToDashboard}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors shrink-0 ${
                                        isDark ? 'text-amber-400 hover:bg-amber-400/10' : 'text-blue-600 hover:bg-blue-50'
                                    }`}
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                    </svg>
                                    <span className="hidden sm:inline">Back</span>
                                </button>
                                <h2 className={`text-lg sm:text-2xl font-bold truncate ${
                                    isDark ? 'text-white' : 'text-gray-900'
                                }`}>Manage Bookings</h2>
                            </div>
                            <div className={`text-sm shrink-0 ${
                                isDark ? 'text-gray-400' : 'text-gray-600'
                            }`}>{filteredBookings.length} of {bookings.length} bookings</div>
                        </div>
                        
                        {/* Filters */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <input
                                type="date"
                                placeholder="Filter by date"
                                value={filters.date}
                                onChange={(e) => setFilters({...filters, date: e.target.value})}
                                className={`px-4 py-2 rounded-xl focus:outline-none border shadow-sm transition-all ${
                                    isDark ? 'bg-slate-800 border-slate-600 text-white focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-300 text-gray-900 focus:border-blue-500 focus:shadow-lg'
                                }`}
                            />
                            <input
                                type="text"
                                placeholder="Filter by room"
                                value={filters.room}
                                onChange={(e) => setFilters({...filters, room: e.target.value})}
                                className={`px-4 py-2 rounded-xl focus:outline-none border shadow-sm transition-all ${
                                    isDark ? 'bg-slate-800 border-slate-600 text-white focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-300 text-gray-900 focus:border-blue-500 focus:shadow-lg'
                                }`}
                            />
                            <select
                                value={filters.status}
                                onChange={(e) => setFilters({...filters, status: e.target.value})}
                                className={`px-4 py-2 rounded-xl focus:outline-none border shadow-sm transition-all ${
                                    isDark ? 'bg-slate-800 border-slate-600 text-white focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-300 text-gray-900 focus:border-blue-500 focus:shadow-lg'
                                }`}
                            >
                                <option value="">All Status</option>
                                <option value="pending">Pending</option>
                                <option value="active">Active</option>
                                <option value="completed">Completed</option>
                            </select>
                            <button
                                onClick={() => setFilters({ date: '', room: '', status: '' })}
                                className={`px-4 py-2 rounded-xl font-semibold transition-all shadow-sm hover:shadow-lg ${
                                    isDark ? 'bg-amber-500/20 text-amber-400 border border-amber-400/50 hover:bg-amber-500/30' : 'bg-gradient-to-r from-orange-400 to-pink-500 text-white hover:from-orange-500 hover:to-pink-600 transform hover:scale-105'
                                }`}
                            >
                                Clear Filters
                            </button>
                        </div>
                        
                        <div className={`rounded-2xl border overflow-hidden transition-all ${
                            isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 border-blue-300/50 shadow-xl backdrop-blur-sm'
                        }`}>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left min-w-[800px]">
                                    <thead className={`uppercase text-xs font-semibold ${
                                        isDark ? 'bg-slate-900 text-gray-400' : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                                    }`}>
                                        <tr>
                                            <th className="p-2 md:p-4 whitespace-nowrap">Booking ID</th>
                                            <th className="p-2 md:p-4 whitespace-nowrap">Guest Details</th>
                                            <th className="p-2 md:p-4 whitespace-nowrap">Room & Dates</th>
                                            <th className="p-2 md:p-4 whitespace-nowrap">Status</th>
                                            <th className="p-2 md:p-4 whitespace-nowrap">Total Amount</th>
                                            <th className="p-2 md:p-4 whitespace-nowrap">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className={isDark ? 'divide-y divide-slate-700' : 'divide-y divide-blue-100'}>
                                        {filteredBookings.length === 0 ? (
                                            <tr><td colSpan="6" className={`p-8 text-center ${
                                isDark ? 'text-gray-400' : 'text-gray-600'
                            }`}>No bookings found</td></tr>
                                        ) : (
                                            filteredBookings.map((booking, idx) => {
                                                const today = new Date().toISOString().split('T')[0]
                                                const isActive = booking?.checkIn <= today && booking?.checkOut > today
                                                const isPending = booking?.checkIn > today
                                                const isCompleted = booking?.checkOut <= today
                                                
                                                return (
                                                    <tr key={idx} className={`transition-colors hover:bg-opacity-50 ${
                                                        isDark ? 'hover:bg-slate-700' : 'hover:bg-blue-50'
                                                    }`}>
                                                        <td className={`p-2 md:p-4 font-mono text-xs md:text-sm ${
                                                            isDark ? 'text-amber-400' : 'text-blue-600'
                                                        }`}>{booking?.bookingId || 'N/A'}</td>
                                                        <td className="p-2 md:p-4">
                                                            <div className={`font-bold text-sm md:text-base ${
                                                                isDark ? 'text-white' : 'text-gray-900'
                                                            }`}>{booking?.name || 'Unknown'}</div>
                                                            <div className={`text-xs ${
                                                                isDark ? 'text-gray-400' : 'text-gray-600'
                                                            }`}>{booking?.email || 'N/A'}</div>
                                                            <div className={`text-xs hidden md:block ${
                                                                isDark ? 'text-gray-400' : 'text-gray-600'
                                                            }`}>{booking?.phone || 'N/A'}</div>
                                                            <div className={`text-xs ${
                                                                isDark ? 'text-blue-400' : 'text-blue-600'
                                                            }`}>{booking?.guests || 0} guests</div>
                                                        </td>
                                                        <td className="p-2 md:p-4">
                                                            <div className={`font-semibold text-sm md:text-base ${
                                                                isDark ? 'text-white' : 'text-gray-900'
                                                            }`}>{booking?.roomName || 'Unknown Room'}</div>
                                                            <div className={`text-xs md:text-sm ${
                                                                isDark ? 'text-gray-400' : 'text-gray-600'
                                                            }`}>In: {booking?.checkIn || 'N/A'}</div>
                                                            <div className={`text-xs md:text-sm ${
                                                                isDark ? 'text-gray-400' : 'text-gray-600'
                                                            }`}>Out: {booking?.checkOut || 'N/A'}</div>
                                                            <div className={`text-xs ${
                                                                isDark ? 'text-amber-400' : 'text-blue-600'
                                                            }`}>{booking?.nights || 0} nights</div>
                                                        </td>
                                                        <td className="p-2 md:p-4">
                                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                                                isActive ? 'bg-green-500/20 text-green-400' :
                                                                isPending ? 'bg-yellow-500/20 text-yellow-400' :
                                                                'bg-gray-500/20 text-gray-400'
                                                            }`}>
                                                                {isActive ? 'Active' : isPending ? 'Pending' : 'Done'}
                                                            </span>
                                                        </td>
                                                        <td className="p-2 md:p-4">
                                                            <div className="font-bold text-green-400 text-sm md:text-base">${booking?.totalPrice || 0}</div>
                                                            <div className="text-xs text-gray-400">${booking?.pricePerNight || 0}/night</div>
                                                        </td>
                                                        <td className="p-2 md:p-4">
                                                            <div className="flex flex-col gap-1 md:gap-2">
                                                                <button
                                                                    onClick={() => setSelectedBooking(booking)}
                                                                    className="text-blue-400 hover:text-blue-300 text-xs md:text-sm font-semibold hover:underline"
                                                                >
                                                                    View
                                                                </button>
                                                                {isPending && (
                                                                    <button
                                                                        onClick={() => {
                                                                            if (window.confirm('Cancel this booking?')) {
                                                                                handleReleaseRoom(booking)
                                                                                const updatedBookings = bookings.filter(b => b?.bookingId !== booking?.bookingId)
                                                                                localStorage.setItem('hotelBookings', JSON.stringify(updatedBookings))
                                                                                setBookings(updatedBookings)
                                                                            }
                                                                        }}
                                                                        className="text-red-400 hover:text-red-300 text-xs md:text-sm font-semibold hover:underline"
                                                                    >
                                                                        Cancel
                                                                    </button>
                                                                )}
                                                                <button
                                                                    onClick={() => handleReleaseRoom(booking)}
                                                                    className="text-amber-400 hover:text-amber-300 text-xs md:text-sm font-semibold hover:underline"
                                                                >
                                                                    Release
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )
                                            })
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        
                        {/* Booking Details Modal */}
                        {selectedBooking && (
                            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 md:p-4">
                                <div className={`rounded-xl border max-w-2xl w-full max-h-[95vh] md:max-h-[90vh] overflow-y-auto ${
                                    isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'
                                }`}>
                                    <div className="p-3 md:p-6">
                                        <div className="flex justify-between items-center mb-3 md:mb-6">
                                            <h3 className={`text-lg md:text-2xl font-bold ${
                                                isDark ? 'text-white' : 'text-gray-900'
                                            }`}>Booking Details</h3>
                                            <button
                                                onClick={() => setSelectedBooking(null)}
                                                className={`hover:opacity-70 text-xl md:text-2xl ${
                                                    isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                                                }`}
                                            >
                                                ×
                                            </button>
                                        </div>
                                        
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-6">
                                            <div>
                                                <h4 className={`text-base md:text-lg font-semibold mb-2 md:mb-3 ${
                                                    isDark ? 'text-amber-400' : 'text-blue-600'
                                                }`}>Guest Information</h4>
                                                <div className="space-y-1 md:space-y-2 text-xs md:text-sm">
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Name:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedBooking.name}</span></div>
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Email:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedBooking.email}</span></div>
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Phone:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedBooking.phone}</span></div>
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Guests:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedBooking.guests}</span></div>
                                                </div>
                                            </div>
                                            
                                            <div className="mt-3 lg:mt-0">
                                                <h4 className={`text-base md:text-lg font-semibold mb-2 md:mb-3 ${
                                                    isDark ? 'text-amber-400' : 'text-blue-600'
                                                }`}>Booking Information</h4>
                                                <div className="space-y-1 md:space-y-2 text-xs md:text-sm">
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Booking ID:</span> <span className={`font-mono ${isDark ? 'text-white' : 'text-gray-900'}`}>{selectedBooking.bookingId}</span></div>
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Room:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedBooking.roomName}</span></div>
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Check-in:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedBooking.checkIn}</span></div>
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Check-out:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedBooking.checkOut}</span></div>
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Nights:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedBooking.nights}</span></div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className={`mt-3 md:mt-6 p-3 md:p-4 rounded-lg ${
                                            isDark ? 'bg-slate-700/50' : 'bg-gray-50'
                                        }`}>
                                            <h4 className={`text-sm md:text-lg font-semibold mb-2 md:mb-3 ${
                                                isDark ? 'text-green-400' : 'text-green-600'
                                            }`}>Payment Summary</h4>
                                            <div className="space-y-1 md:space-y-2 text-xs md:text-sm">
                                                <div className="flex justify-between"><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Price per night:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>${selectedBooking.pricePerNight}</span></div>
                                                <div className="flex justify-between"><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Number of nights:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedBooking.nights}</span></div>
                                                <div className={`border-t pt-2 mt-2 ${
                                                    isDark ? 'border-slate-600' : 'border-gray-300'
                                                }`}>
                                                    <div className="flex justify-between text-sm md:text-lg font-bold"><span className={isDark ? 'text-white' : 'text-gray-900'}>Total Amount:</span> <span className={isDark ? 'text-green-400' : 'text-green-600'}>${selectedBooking.totalPrice}</span></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )
            case 'rooms':
                return <RoomManagement rooms={rooms} setRooms={setRooms} inventory={inventory} handleUpdateInventory={handleUpdateInventory} goBackToDashboard={goBackToDashboard} isDark={isDark} />
            case 'customers':
                const customers = bookings.reduce((acc, booking) => {
                    const existing = acc.find(c => c.email === booking.email)
                    if (existing) {
                        existing.bookings.push(booking)
                        existing.totalBookings++
                    } else {
                        acc.push({
                            name: booking.name,
                            email: booking.email,
                            phone: booking.phone,
                            bookings: [booking],
                            totalBookings: 1
                        })
                    }
                    return acc
                }, [])
                
                const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')

                return (
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <button
                                onClick={() => {
                                    setActiveSection('dashboard')
                                    window.scrollTo(0, 0)
                                }}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                                    isDark ? 'text-amber-400 hover:bg-amber-400/10' : 'text-blue-600 hover:bg-blue-50'
                                }`}
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                </svg>
                                <span className="hidden sm:inline">Back</span>
                            </button>
                            <h2 className={`text-xl sm:text-2xl font-bold ${
                                isDark ? 'text-white' : 'text-gray-900'
                            }`}>Customer Management</h2>
                        </div>
                        
                        <div className="mb-6">
                            <h3 className={`text-2xl font-bold mb-4 ${
                                isDark ? 'text-white' : 'text-gray-900'
                            }`}>👥 Registered Users ({registeredUsers.length})</h3>
                            <div className={`rounded-xl border overflow-hidden ${
                                isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-blue-200/50 shadow-lg'
                            }`}>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-slate-900 text-gray-400 uppercase text-xs">
                                            <tr>
                                                <th className="p-4">User ID</th>
                                                <th className="p-4">Name</th>
                                                <th className="p-4">Email</th>
                                                <th className="p-4">Phone</th>
                                                <th className="p-4">Gender</th>
                                                <th className="p-4">Join Date</th>
                                            </tr>
                                        </thead>
                                        <tbody className={isDark ? 'divide-y divide-slate-700' : 'divide-y divide-blue-100'}>
                                            {registeredUsers.length === 0 ? (
                                                <tr><td colSpan="6" className={`p-8 text-center ${
                                                    isDark ? 'text-gray-500' : 'text-gray-600'
                                                }`}>No registered users found</td></tr>
                                            ) : (
                                                registeredUsers.map((user, idx) => (
                                                    <tr key={idx} className={`transition-colors ${
                                                        isDark ? 'hover:bg-slate-800/50' : 'hover:bg-blue-50'
                                                    }`}>
                                                        <td className="p-4">
                                                            <div className={`font-mono text-sm ${
                                                                isDark ? 'text-amber-400' : 'text-blue-600'
                                                            }`}>{user.id || `USER${idx}`}</div>
                                                        </td>
                                                        <td className="p-4">
                                                            <div className={`font-bold ${
                                                                isDark ? 'text-white' : 'text-gray-900'
                                                            }`}>{user.firstName} {user.lastName}</div>
                                                        </td>
                                                        <td className="p-4">
                                                            <div className={`text-sm ${
                                                                isDark ? 'text-gray-300' : 'text-gray-600'
                                                            }`}>{user.email}</div>
                                                        </td>
                                                        <td className="p-4">
                                                            <div className={`text-sm ${
                                                                isDark ? 'text-gray-400' : 'text-gray-500'
                                                            }`}>{user.phone || 'N/A'}</div>
                                                        </td>
                                                        <td className="p-4">
                                                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                                                isDark ? 'bg-purple-500/20 text-purple-400' : 'bg-purple-100 text-purple-700'
                                                            }`}>
                                                                {user.gender || 'N/A'}
                                                            </span>
                                                        </td>
                                                        <td className="p-4">
                                                            <div className={`text-sm ${
                                                                isDark ? 'text-gray-400' : 'text-gray-500'
                                                            }`}>{new Date(user.joinDate).toLocaleDateString()}</div>
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <h3 className={`text-2xl font-bold mb-4 ${
                                isDark ? 'text-white' : 'text-gray-900'
                            }`}>📋 Booking Customers ({customers.length})</h3>
                            <div className={`rounded-xl border overflow-hidden ${
                                isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-blue-200/50 shadow-lg'
                            }`}>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-slate-900 text-gray-400 uppercase text-xs">
                                            <tr>
                                                <th className="p-4">Guest Name</th>
                                                <th className="p-4">Contact Info</th>
                                                <th className="p-4">Total Bookings</th>
                                                <th className="p-4">Upcoming Check-ins</th>
                                            </tr>
                                        </thead>
                                        <tbody className={isDark ? 'divide-y divide-slate-700' : 'divide-y divide-blue-100'}>
                                            {customers.length === 0 ? (
                                                <tr><td colSpan="4" className={`p-8 text-center ${
                                                    isDark ? 'text-gray-500' : 'text-gray-600'
                                                }`}>No customers found</td></tr>
                                            ) : (
                                                customers.map((customer, idx) => {
                                                    const upcomingBookings = customer.bookings.filter(b => b.checkIn > new Date().toISOString().split('T')[0])
                                                    return (
                                                        <tr key={idx} className={`transition-colors ${
                                                            isDark ? 'hover:bg-slate-800/50' : 'hover:bg-blue-50'
                                                        }`}>
                                                            <td className="p-4">
                                                                <div className={`font-bold ${
                                                                    isDark ? 'text-white' : 'text-gray-900'
                                                                }`}>{customer.name}</div>
                                                            </td>
                                                            <td className="p-4">
                                                                <div className={`text-sm ${
                                                                    isDark ? 'text-gray-300' : 'text-gray-600'
                                                                }`}>{customer.email}</div>
                                                                <div className={`text-sm ${
                                                                    isDark ? 'text-gray-400' : 'text-gray-500'
                                                                }`}>{customer.phone}</div>
                                                            </td>
                                                            <td className="p-4">
                                                                <span className={`px-2 py-1 rounded text-sm font-semibold ${
                                                                    isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-100 text-blue-700'
                                                                }`}>
                                                                    {customer.totalBookings} bookings
                                                                </span>
                                                            </td>
                                                            <td className="p-4">
                                                                {upcomingBookings.length > 0 ? (
                                                                    <div className="space-y-1">
                                                                        {upcomingBookings.map((booking, bidx) => (
                                                                            <div key={bidx} className="text-sm">
                                                                                <span className="text-green-400 font-semibold">{booking.checkIn}</span>
                                                                                <span className="text-gray-400 ml-2">({booking.roomName})</span>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <span className="text-gray-500 text-sm">No upcoming bookings</span>
                                                                )}
                                                            </td>
                                                        </tr>
                                                    )
                                                })
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            case 'messages':
                return (
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <button
                                onClick={() => {
                                    setActiveSection('dashboard')
                                    window.scrollTo(0, 0)
                                }}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                                    isDark ? 'text-amber-400 hover:bg-amber-400/10' : 'text-blue-600 hover:bg-blue-50'
                                }`}
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                </svg>
                                <span className="hidden sm:inline">Back</span>
                            </button>
                            <h2 className={`text-xl sm:text-2xl font-bold ${
                                isDark ? 'text-white' : 'text-gray-900'
                            }`}>Messages & Inquiries</h2>
                        </div>
                        <div className={`rounded-xl border overflow-hidden ${
                            isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-blue-200/50 shadow-lg'
                        }`}>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-900 text-gray-400 uppercase text-xs">
                                        <tr>
                                            <th className="p-4">Customer</th>
                                            <th className="p-4">Subject</th>
                                            <th className="p-4">Type</th>
                                            <th className="p-4">Status</th>
                                            <th className="p-4">Date</th>
                                            <th className="p-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-700">
                                        {!messages || messages.length === 0 ? (
                                            <tr><td colSpan="6" className={`p-8 text-center ${
                                                isDark ? 'text-gray-500' : 'text-gray-600'
                                            }`}>No messages found</td></tr>
                                        ) : (
                                            messages.map((message, idx) => (
                                                <tr key={idx} className={`transition-colors ${
                                                    isDark ? 'hover:bg-slate-800/50' : 'hover:bg-blue-50'
                                                }`}>
                                                    <td className="p-4">
                                                        <div className={`font-bold ${
                                                            isDark ? 'text-white' : 'text-gray-900'
                                                        }`}>{message.customerName}</div>
                                                        <div className={`text-xs ${
                                                            isDark ? 'text-gray-400' : 'text-gray-600'
                                                        }`}>{message.email}</div>
                                                    </td>
                                                    <td className={`p-4 ${
                                                        isDark ? 'text-white' : 'text-gray-900'
                                                    }`}>{message.subject}</td>
                                                    <td className="p-4">
                                                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                                            message.type === 'ai_chat' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                                                        }`}>
                                                            {message.type === 'ai_chat' ? 'AI Chat' : 'Contact Form'}
                                                        </span>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                                            message.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                                                            message.status === 'replied' ? 'bg-green-500/20 text-green-400' :
                                                            'bg-gray-500/20 text-gray-400'
                                                        }`}>
                                                            {message.status}
                                                        </span>
                                                    </td>
                                                    <td className={`p-4 text-sm ${
                                                        isDark ? 'text-gray-300' : 'text-gray-600'
                                                    }`}>{message.timestamp}</td>
                                                    <td className="p-4">
                                                        <button
                                                            onClick={() => setSelectedMessage(message)}
                                                            className="text-blue-400 hover:text-blue-300 text-sm font-semibold hover:underline"
                                                        >
                                                            View Details
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Message Details Modal */}
                        {selectedMessage && (
                            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                                <div className={`rounded-xl border max-w-4xl w-full max-h-[90vh] overflow-y-auto ${
                                    isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'
                                }`}>
                                    <div className="p-6">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className={`text-2xl font-bold ${
                                                isDark ? 'text-white' : 'text-gray-900'
                                            }`}>Message Details</h3>
                                            <button
                                                onClick={() => setSelectedMessage(null)}
                                                className={`text-2xl ${
                                                    isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                                                }`}
                                            >
                                                ×
                                            </button>
                                        </div>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                            <div>
                                                <h4 className={`text-lg font-semibold mb-3 ${
                                                    isDark ? 'text-amber-400' : 'text-blue-600'
                                                }`}>Customer Information</h4>
                                                <div className="space-y-2 text-sm">
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Name:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedMessage.customerName}</span></div>
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Email:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedMessage.email}</span></div>
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Phone:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedMessage.phone}</span></div>
                                                </div>
                                            </div>
                                            
                                            <div>
                                                <h4 className={`text-lg font-semibold mb-3 ${
                                                    isDark ? 'text-amber-400' : 'text-blue-600'
                                                }`}>Message Information</h4>
                                                <div className="space-y-2 text-sm">
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Subject:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedMessage.subject}</span></div>
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Type:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedMessage.type === 'ai_chat' ? 'AI Chat Session' : 'Contact Form'}</span></div>
                                                    <div><span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Date:</span> <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedMessage.timestamp}</span></div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Original Message */}
                                        <div className="mb-6">
                                            <h4 className={`text-lg font-semibold mb-3 ${
                                                isDark ? 'text-blue-400' : 'text-blue-600'
                                            }`}>Original Message</h4>
                                            <div className={`p-4 rounded-lg ${
                                                isDark ? 'bg-slate-700/50' : 'bg-gray-50'
                                            }`}>
                                                <p className={isDark ? 'text-gray-300' : 'text-gray-700'}>{selectedMessage.message}</p>
                                            </div>
                                        </div>

                                        {/* AI Chat Log */}
                                        {selectedMessage.chatLog && (
                                            <div className="mb-6">
                                                <h4 className={`text-lg font-semibold mb-3 ${
                                                    isDark ? 'text-purple-400' : 'text-purple-600'
                                                }`}>AI Chat Log</h4>
                                                <div className="space-y-3 max-h-60 overflow-y-auto">
                                                    {selectedMessage.chatLog.map((chat, idx) => (
                                                        <div key={idx} className={`p-3 rounded-lg ${
                                                            chat.sender === 'customer' ? 'bg-blue-500/20 border-l-4 border-blue-400' : 'bg-purple-500/20 border-l-4 border-purple-400'
                                                        }`}>
                                                            <div className="flex justify-between items-start mb-1">
                                                                <span className={`text-sm font-semibold ${
                                                                    chat.sender === 'customer' ? 'text-blue-400' : 'text-purple-400'
                                                                }`}>
                                                                    {chat.sender === 'customer' ? 'Customer' : 'AI Assistant'}
                                                                </span>
                                                                <span className={`text-xs ${
                                                                    isDark ? 'text-gray-400' : 'text-gray-500'
                                                                }`}>{chat.time}</span>
                                                            </div>
                                                            <p className={`text-sm ${
                                                                isDark ? 'text-gray-300' : 'text-gray-700'
                                                            }`}>{chat.message}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Previous Replies */}
                                        {selectedMessage.replies && selectedMessage.replies.length > 0 && (
                                            <div className="mb-6">
                                                <h4 className={`text-lg font-semibold mb-3 ${
                                                    isDark ? 'text-green-400' : 'text-green-600'
                                                }`}>Previous Replies</h4>
                                                <div className="space-y-3">
                                                    {selectedMessage.replies.map((reply, idx) => (
                                                        <div key={idx} className="p-4 bg-green-500/10 border border-green-400/20 rounded-lg">
                                                            <div className="flex justify-between items-start mb-2">
                                                                <span className="text-sm font-semibold text-green-400">{reply.admin}</span>
                                                                <span className={`text-xs ${
                                                                    isDark ? 'text-gray-400' : 'text-gray-500'
                                                                }`}>{reply.timestamp}</span>
                                                            </div>
                                                            <p className={isDark ? 'text-gray-300' : 'text-gray-700'}>{reply.text}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Reply Section */}
                                        <div>
                                            <h4 className={`text-lg font-semibold mb-3 ${
                                                isDark ? 'text-amber-400' : 'text-blue-600'
                                            }`}>Send Reply</h4>
                                            <textarea
                                                value={replyText}
                                                onChange={(e) => setReplyText(e.target.value)}
                                                className={`w-full p-3 rounded border h-24 focus:outline-none ${
                                                    isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-white text-gray-900 border-gray-300 focus:border-blue-400'
                                                }`}
                                                placeholder="Type your reply here..."
                                            />
                                            <div className="flex gap-3 mt-3">
                                                <button
                                                    onClick={() => {
                                                        if (replyText.trim()) {
                                                            const updatedMessages = messages.map(msg => 
                                                                msg.id === selectedMessage.id 
                                                                    ? { ...msg, replies: [...(msg.replies || []), { text: replyText, timestamp: new Date().toLocaleString(), admin: 'Admin' }], status: 'replied' }
                                                                    : msg
                                                            )
                                                            setMessages(updatedMessages)
                                                            localStorage.setItem('hotelMessages', JSON.stringify(updatedMessages))
                                                            setReplyText('')
                                                            setSelectedMessage(null)
                                                        }
                                                    }}
                                                    className={`px-4 py-2 rounded font-semibold transition-colors ${
                                                        isDark ? 'bg-amber-500 text-slate-900 hover:bg-amber-400' : 'bg-blue-500 text-white hover:bg-blue-600'
                                                    }`}
                                                >
                                                    Send Reply
                                                </button>
                                                <button
                                                    onClick={() => setSelectedMessage(null)}
                                                    className={`px-4 py-2 rounded transition-colors ${
                                                        isDark ? 'bg-slate-600 text-white hover:bg-slate-500' : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                                                    }`}
                                                >
                                                    Close
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )
            case 'reports':
                const totalRevenue = bookings.reduce((acc, curr) => acc + (curr.totalPrice || 0), 0)
                const avgBookingValue = bookings.length > 0 ? totalRevenue / bookings.length : 0
                const occupancyRate = totalRooms > 0 ? ((bookedRooms / totalRooms) * 100).toFixed(1) : 0
                const monthlyBookings = bookings.filter(b => {
                    const bookingDate = new Date(b.checkIn)
                    const currentMonth = new Date().getMonth()
                    return bookingDate.getMonth() === currentMonth
                }).length
                
                return (
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <button
                                onClick={() => {
                                    setActiveSection('dashboard')
                                    window.scrollTo(0, 0)
                                }}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                                    isDark ? 'text-amber-400 hover:bg-amber-400/10' : 'text-blue-600 hover:bg-blue-50'
                                }`}
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                </svg>
                                <span className="hidden sm:inline">Back</span>
                            </button>
                            <h2 className={`text-xl sm:text-2xl font-bold ${
                                isDark ? 'text-white' : 'text-gray-900'
                            }`}>Reports & Analytics</h2>
                        </div>
                        
                        {/* Revenue Overview */}
                        {/* User Activity Tracking */}
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                👥 User Activity Tracking
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                                <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 p-6 rounded-2xl border border-cyan-400/30">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="text-cyan-400 text-sm font-semibold mb-1">Guest Visitors</h4>
                                            <p className="text-3xl font-black text-white">{activityCounters.guests}</p>
                                        </div>
                                        <div className="text-4xl opacity-60">👤</div>
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 p-6 rounded-2xl border border-emerald-400/30">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="text-emerald-400 text-sm font-semibold mb-1">New Signups</h4>
                                            <p className="text-3xl font-black text-white">{activityCounters.signups}</p>
                                        </div>
                                        <div className="text-4xl opacity-60">✨</div>
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 p-6 rounded-2xl border border-orange-400/30">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="text-orange-400 text-sm font-semibold mb-1">User Logins</h4>
                                            <p className="text-3xl font-black text-white">{activityCounters.logins}</p>
                                        </div>
                                        <div className="text-4xl opacity-60">🔑</div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6">
                                <h4 className="text-lg font-bold text-white mb-4">Recent User Activity</h4>
                                <div className="space-y-3 max-h-60 overflow-y-auto">
                                    {userActivities.slice(-10).reverse().map((activity, idx) => (
                                        <div key={idx} className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-lg">
                                            <div className={`w-2 h-2 rounded-full ${
                                                activity.type === 'guest_entry' ? 'bg-cyan-400' :
                                                activity.type === 'user_signup' ? 'bg-emerald-400' :
                                                'bg-orange-400'
                                            }`}></div>
                                            <div className="flex-1">
                                                <div className="text-white text-sm">
                                                    {activity.type === 'guest_entry' && 'New guest entered the site'}
                                                    {activity.type === 'user_signup' && `New user signed up: ${activity.userInfo.name || activity.userInfo.email}`}
                                                    {activity.type === 'user_login' && `User logged in: ${activity.userInfo.email}`}
                                                </div>
                                                <div className="text-gray-400 text-xs">
                                                    {new Date(activity.timestamp).toLocaleString()}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    {userActivities.length === 0 && (
                                        <div className="text-gray-400 text-center py-4">No user activity recorded yet</div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            <div className="bg-slate-800/50 p-6 rounded-xl border border-green-400/20">
                                <h3 className="text-green-400 text-sm mb-1">Total Revenue</h3>
                                <p className="text-3xl font-bold text-white">${totalRevenue.toLocaleString()}</p>
                                <p className="text-xs text-gray-400 mt-1">All time</p>
                            </div>
                            <div className="bg-slate-800/50 p-6 rounded-xl border border-blue-400/20">
                                <h3 className="text-blue-400 text-sm mb-1">Avg Booking Value</h3>
                                <p className="text-3xl font-bold text-white">${avgBookingValue.toFixed(0)}</p>
                                <p className="text-xs text-gray-400 mt-1">Per booking</p>
                            </div>
                            <div className="bg-slate-800/50 p-6 rounded-xl border border-purple-400/20">
                                <h3 className="text-purple-400 text-sm mb-1">Occupancy Rate</h3>
                                <p className="text-3xl font-bold text-white">{occupancyRate}%</p>
                                <p className="text-xs text-gray-400 mt-1">Current</p>
                            </div>
                            <div className="bg-slate-800/50 p-6 rounded-xl border border-amber-400/20">
                                <h3 className="text-amber-400 text-sm mb-1">Monthly Bookings</h3>
                                <p className="text-3xl font-bold text-white">{monthlyBookings}</p>
                                <p className="text-xs text-gray-400 mt-1">This month</p>
                            </div>
                        </div>
                        
                        {/* Room Performance */}
                        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6 mb-8">
                            <h3 className={`text-xl font-bold mb-4 ${
                                isDark ? 'text-white' : 'text-black'
                            }`}>Room Performance</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="text-gray-400 text-sm">
                                        <tr>
                                            <th className="pb-3">Room Type</th>
                                            <th className="pb-3">Total Units</th>
                                            <th className="pb-3">Available</th>
                                            <th className="pb-3">Bookings</th>
                                            <th className="pb-3">Revenue</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {rooms.map(room => {
                                            const roomBookings = bookings.filter(b => b.roomName === room.name)
                                            const roomRevenue = roomBookings.reduce((acc, curr) => acc + (curr.totalPrice || 0), 0)
                                            return (
                                                <tr key={room.id} className="border-t border-slate-700">
                                                    <td className="py-3 text-white font-semibold">{room.name}</td>
                                                    <td className="py-3 text-gray-300">{room.totalUnits}</td>
                                                    <td className="py-3 text-amber-400">{inventory[room.id] || 0}</td>
                                                    <td className="py-3 text-blue-400">{roomBookings.length}</td>
                                                    <td className="py-3 text-green-400 font-semibold">${roomRevenue.toLocaleString()}</td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        
                        {/* Export Options */}
                        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6">
                            <h3 className="text-xl font-bold text-white mb-4">Export Data</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <button 
                                    onClick={() => {
                                        const data = JSON.stringify(bookings, null, 2)
                                        const blob = new Blob([data], { type: 'application/json' })
                                        const url = URL.createObjectURL(blob)
                                        const a = document.createElement('a')
                                        a.href = url
                                        a.download = 'bookings-export.json'
                                        a.click()
                                    }}
                                    className="p-4 bg-blue-500/20 border border-blue-400/50 rounded-lg hover:bg-blue-500/30 transition-colors text-center"
                                >
                                    <div className="text-2xl mb-2">📋</div>
                                    <div className="text-blue-400 font-semibold">Export Bookings</div>
                                    <div className="text-xs text-gray-400">JSON format</div>
                                </button>
                                <button 
                                    onClick={() => {
                                        const data = JSON.stringify(rooms, null, 2)
                                        const blob = new Blob([data], { type: 'application/json' })
                                        const url = URL.createObjectURL(blob)
                                        const a = document.createElement('a')
                                        a.href = url
                                        a.download = 'rooms-export.json'
                                        a.click()
                                    }}
                                    className="p-4 bg-amber-500/20 border border-amber-400/50 rounded-lg hover:bg-amber-500/30 transition-colors text-center"
                                >
                                    <div className="text-2xl mb-2">🏨</div>
                                    <div className="text-amber-400 font-semibold">Export Rooms</div>
                                    <div className="text-xs text-gray-400">JSON format</div>
                                </button>
                                <button 
                                    onClick={() => {
                                        const reportData = {
                                            summary: { totalRevenue, avgBookingValue, occupancyRate, monthlyBookings },
                                            bookings,
                                            rooms,
                                            inventory,
                                            generatedAt: new Date().toISOString()
                                        }
                                        const data = JSON.stringify(reportData, null, 2)
                                        const blob = new Blob([data], { type: 'application/json' })
                                        const url = URL.createObjectURL(blob)
                                        const a = document.createElement('a')
                                        a.href = url
                                        a.download = 'full-report.json'
                                        a.click()
                                    }}
                                    className="p-4 bg-green-500/20 border border-green-400/50 rounded-lg hover:bg-green-500/30 transition-colors text-center"
                                >
                                    <div className="text-2xl mb-2">📈</div>
                                    <div className="text-green-400 font-semibold">Full Report</div>
                                    <div className="text-xs text-gray-400">Complete data</div>
                                </button>
                            </div>
                        </div>
                    </div>
                )
            case 'staff':
                const filteredStaff = staffFilter === 'all' ? staff : staff.filter(s => s.status === staffFilter)
                
                return (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-3xl font-black text-white">👨‍💼 Staff Management</h2>
                            <button 
                                onClick={handleAddStaff}
                                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-bold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg"
                            >
                                + Add Staff Member
                            </button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                            <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 p-6 rounded-2xl border border-blue-400/30">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-blue-400 text-sm font-semibold mb-1">Total Staff</h3>
                                        <p className="text-3xl font-black text-white">{staff.length}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">👥</div>
                                </div>
                            </div>
                            <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 p-6 rounded-2xl border border-green-400/30">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-green-400 text-sm font-semibold mb-1">Active Staff</h3>
                                        <p className="text-3xl font-black text-white">{staff.filter(s => s.status === 'active').length}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">✅</div>
                                </div>
                            </div>
                            <div className="bg-gradient-to-br from-red-500/20 to-red-600/20 p-6 rounded-2xl border border-red-400/30">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-red-400 text-sm font-semibold mb-1">Inactive Staff</h3>
                                        <p className="text-3xl font-black text-white">{staff.filter(s => s.status === 'inactive').length}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">❌</div>
                                </div>
                            </div>
                            <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 p-6 rounded-2xl border border-purple-400/30">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-purple-400 text-sm font-semibold mb-1">On Leave</h3>
                                        <p className="text-3xl font-black text-white">{staff.filter(s => s.status === 'on-leave').length}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">🏖️</div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Filter Tabs */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            <button
                                onClick={() => setStaffFilter('all')}
                                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                                    staffFilter === 'all' 
                                        ? 'bg-blue-500 text-white' 
                                        : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                                }`}
                            >
                                All Staff ({staff.length})
                            </button>
                            <button
                                onClick={() => setStaffFilter('active')}
                                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                                    staffFilter === 'active' 
                                        ? 'bg-green-500 text-white' 
                                        : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                                }`}
                            >
                                Active ({staff.filter(s => s.status === 'active').length})
                            </button>
                            <button
                                onClick={() => setStaffFilter('inactive')}
                                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                                    staffFilter === 'inactive' 
                                        ? 'bg-red-500 text-white' 
                                        : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                                }`}
                            >
                                Inactive ({staff.filter(s => s.status === 'inactive').length})
                            </button>
                            <button
                                onClick={() => setStaffFilter('on-leave')}
                                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                                    staffFilter === 'on-leave' 
                                        ? 'bg-purple-500 text-white' 
                                        : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                                }`}
                            >
                                On Leave ({staff.filter(s => s.status === 'on-leave').length})
                            </button>
                        </div>
                        
                        <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700/50 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-slate-900/50">
                                        <tr className="text-gray-400 text-sm">
                                            <th className="p-4 text-left font-semibold">Employee</th>
                                            <th className="p-4 text-left font-semibold">Role & Department</th>
                                            <th className="p-4 text-left font-semibold">Contact</th>
                                            <th className="p-4 text-left font-semibold">Schedule</th>
                                            <th className="p-4 text-left font-semibold">Status</th>
                                            <th className="p-4 text-left font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredStaff.length === 0 ? (
                                            <tr>
                                                <td colSpan="6" className="p-8 text-center text-gray-400">
                                                    No staff members found for this filter
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredStaff.map(member => (
                                                <tr key={member.id} className="border-t border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                                                    <td className="p-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                                                                member.status === 'active' ? 'bg-gradient-to-br from-green-500 to-blue-600' :
                                                                member.status === 'inactive' ? 'bg-gradient-to-br from-red-500 to-gray-600' :
                                                                'bg-gradient-to-br from-purple-500 to-pink-600'
                                                            }`}>
                                                                {member.name.split(' ').map(n => n[0]).join('')}
                                                            </div>
                                                            <div>
                                                                <div className="font-bold text-white">{member.name}</div>
                                                                <div className="text-sm text-gray-400">ID: {member.id}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="font-semibold text-white">{member.role}</div>
                                                        <div className="text-sm text-blue-400">{member.department}</div>
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="text-sm text-gray-300">{member.email}</div>
                                                        <div className="text-sm text-gray-400">{member.phone}</div>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                            member.shift === 'Day' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-blue-500/20 text-blue-400'
                                                        }`}>
                                                            {member.shift} Shift
                                                        </span>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                            member.status === 'active' ? 'bg-green-500/20 text-green-400' :
                                                            member.status === 'inactive' ? 'bg-red-500/20 text-red-400' :
                                                            'bg-purple-500/20 text-purple-400'
                                                        }`}>
                                                            {member.status === 'on-leave' ? 'On Leave' : member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                                                        </span>
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex gap-2">
                                                            <button 
                                                                onClick={() => handleEditStaff(member)}
                                                                className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-sm hover:bg-blue-500/30 transition-colors"
                                                            >
                                                                Edit
                                                            </button>
                                                            <button 
                                                                onClick={() => handleDeleteStaff(member.id)}
                                                                className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition-colors"
                                                            >
                                                                Remove
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Staff Modal */}
                        {showStaffModal && (
                            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                                <div className={`rounded-2xl border max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl ${
                                isDark ? 'bg-slate-800 border-slate-700' : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 border-blue-300/50 backdrop-blur-sm'
                            }`}>
                                    <div className="p-6">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className="text-2xl font-bold text-white">
                                                {editingStaff ? 'Edit Staff Member' : 'Add New Staff Member'}
                                            </h3>
                                            <button
                                                onClick={() => setShowStaffModal(false)}
                                                className="text-gray-400 hover:text-white text-2xl"
                                            >
                                                ×
                                            </button>
                                        </div>
                                        
                                        <div className="space-y-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-gray-300 text-sm mb-1">Full Name</label>
                                                    <input
                                                        type="text"
                                                        value={staffForm.name}
                                                        onChange={(e) => updateStaffField('name', e.target.value)}
                                                        className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                                        placeholder="John Doe"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-gray-300 text-sm mb-1">Role</label>
                                                    <input
                                                        type="text"
                                                        value={staffForm.role}
                                                        onChange={(e) => updateStaffField('role', e.target.value)}
                                                        className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                                        placeholder="Front Desk Agent"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-gray-300 text-sm mb-1">Department</label>
                                                    <select
                                                        value={staffForm.department}
                                                        onChange={(e) => updateStaffField('department', e.target.value)}
                                                        className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                                    >
                                                        <option value="">Select Department</option>
                                                        <option value="Management">Management</option>
                                                        <option value="Reception">Reception</option>
                                                        <option value="Housekeeping">Housekeeping</option>
                                                        <option value="Maintenance">Maintenance</option>
                                                        <option value="Food & Beverage">Food & Beverage</option>
                                                        <option value="Security">Security</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="block text-gray-300 text-sm mb-1">Shift</label>
                                                    <select
                                                        value={staffForm.shift}
                                                        onChange={(e) => updateStaffField('shift', e.target.value)}
                                                        className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                                    >
                                                        <option value="Day">Day Shift</option>
                                                        <option value="Night">Night Shift</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-gray-300 text-sm mb-1">Email</label>
                                                    <input
                                                        type="email"
                                                        value={staffForm.email}
                                                        onChange={(e) => updateStaffField('email', e.target.value)}
                                                        className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                                        placeholder="john@hotel.com"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-gray-300 text-sm mb-1">Phone</label>
                                                    <input
                                                        type="tel"
                                                        value={staffForm.phone}
                                                        onChange={(e) => updateStaffField('phone', e.target.value)}
                                                        className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                                        placeholder="+1-555-0123"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-gray-300 text-sm mb-1">Salary</label>
                                                    <input
                                                        type="text"
                                                        value={staffForm.salary}
                                                        onChange={(e) => updateStaffField('salary', e.target.value)}
                                                        className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                                        placeholder="$45000"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-gray-300 text-sm mb-1">Status</label>
                                                    <select
                                                        value={staffForm.status}
                                                        onChange={(e) => updateStaffField('status', e.target.value)}
                                                        className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                                    >
                                                        <option value="active">Active</option>
                                                        <option value="inactive">Inactive</option>
                                                        <option value="on-leave">On Leave</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex gap-3 mt-6">
                                            <button
                                                onClick={handleSaveStaff}
                                                className={`px-4 py-2 rounded-xl font-semibold transition-all shadow-sm hover:shadow-lg ${
                                                    isDark ? 'bg-blue-500 text-white hover:bg-blue-400' : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105'
                                                }`}
                                            >
                                                {editingStaff ? 'Update Staff' : 'Add Staff'}
                                            </button>
                                            <button
                                                onClick={() => setShowStaffModal(false)}
                                                className={`px-4 py-2 rounded-xl transition-all shadow-sm hover:shadow-lg ${
                                                    isDark ? 'bg-slate-600 text-white hover:bg-slate-500' : 'bg-gradient-to-r from-gray-400 to-gray-500 text-white hover:from-gray-500 hover:to-gray-600 transform hover:scale-105'
                                                }`}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )
            case 'maintenance':
                return (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className={`text-3xl font-black ${
                                isDark ? 'text-white' : 'text-black'
                            }`}>🔧 Maintenance Requests</h2>
                            <button 
                                onClick={handleAddMaintenanceRequest}
                                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-bold hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg"
                            >
                                + New Request
                            </button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                            <div className="bg-gradient-to-br from-red-500/20 to-red-600/20 p-6 rounded-2xl border border-red-400/30">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-red-400 text-sm font-semibold mb-1">High Priority</h3>
                                        <p className="text-3xl font-black text-white">{maintenanceRequests.filter(r => r.priority === 'high').length}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">🚨</div>
                                </div>
                            </div>
                            <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 p-6 rounded-2xl border border-yellow-400/30">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-yellow-400 text-sm font-semibold mb-1">In Progress</h3>
                                        <p className="text-3xl font-black text-white">{maintenanceRequests.filter(r => r.status === 'in-progress').length}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">⚡</div>
                                </div>
                            </div>
                            <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 p-6 rounded-2xl border border-blue-400/30">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-blue-400 text-sm font-semibold mb-1">Pending</h3>
                                        <p className="text-3xl font-black text-white">{maintenanceRequests.filter(r => r.status === 'pending').length}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">⏳</div>
                                </div>
                            </div>
                            <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 p-6 rounded-2xl border border-green-400/30">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-green-400 text-sm font-semibold mb-1">Completed</h3>
                                        <p className="text-3xl font-black text-white">{maintenanceRequests.filter(r => r.status === 'completed').length}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">✅</div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700/50 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-slate-900/50">
                                        <tr className="text-gray-400 text-sm">
                                            <th className="p-4 text-left font-semibold">Request ID</th>
                                            <th className="p-4 text-left font-semibold">Room & Issue</th>
                                            <th className="p-4 text-left font-semibold">Priority</th>
                                            <th className="p-4 text-left font-semibold">Status</th>
                                            <th className="p-4 text-left font-semibold">Assigned To</th>
                                            <th className="p-4 text-left font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {maintenanceRequests.map(request => (
                                            <tr key={request.id} className="border-t border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                                                <td className="p-4">
                                                    <div className="font-mono text-amber-400 font-bold">#{request.id.toString().padStart(4, '0')}</div>
                                                    <div className="text-xs text-gray-400">{request.date}</div>
                                                </td>
                                                <td className="p-4">
                                                    <div className="font-bold text-white">{request.room}</div>
                                                    <div className="text-sm text-gray-300">{request.issue}</div>
                                                    <div className="text-xs text-gray-400">Reported by: {request.reportedBy}</div>
                                                </td>
                                                <td className="p-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                                        request.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                                                        request.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                                        'bg-green-500/20 text-green-400'
                                                    }`}>
                                                        {request.priority.toUpperCase()}
                                                    </span>
                                                </td>
                                                <td className="p-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                        request.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                                                        request.status === 'in-progress' ? 'bg-yellow-500/20 text-yellow-400' :
                                                        'bg-blue-500/20 text-blue-400'
                                                    }`}>
                                                        {request.status.replace('-', ' ').toUpperCase()}
                                                    </span>
                                                </td>
                                                <td className="p-4">
                                                    <div className="text-white font-semibold">{request.assignedTo}</div>
                                                </td>
                                                <td className="p-4">
                                                    <div className="flex gap-2">
                                                        <button 
                                                            onClick={() => handleEditMaintenanceRequest(request)}
                                                            className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-sm hover:bg-blue-500/30 transition-colors"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button 
                                                            onClick={() => handleDeleteMaintenanceRequest(request.id)}
                                                            className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition-colors"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Maintenance Modal */}
                        {showMaintenanceModal && (
                            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                                <div className={`rounded-2xl border max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl ${
                                    isDark ? 'bg-slate-800 border-slate-700' : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 border-blue-300/50 backdrop-blur-sm'
                                }`}>
                                    <div className="p-6">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className={`text-2xl font-bold ${
                                                isDark ? 'text-white' : 'text-black'
                                            }`}>
                                                {editingMaintenanceRequest ? 'Edit Maintenance Request' : 'New Maintenance Request'}
                                            </h3>
                                            <button
                                                onClick={() => setShowMaintenanceModal(false)}
                                                className={`text-2xl ${
                                                    isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                                                }`}
                                            >
                                                ×
                                            </button>
                                        </div>
                                        
                                        <div className="space-y-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Room/Location</label>
                                                    <input
                                                        type="text"
                                                        value={maintenanceForm.room}
                                                        onChange={(e) => updateMaintenanceField('room', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                        placeholder="e.g., Room 101, Lobby, Pool Area"
                                                    />
                                                </div>
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Priority</label>
                                                    <select
                                                        value={maintenanceForm.priority}
                                                        onChange={(e) => updateMaintenanceField('priority', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                    >
                                                        <option value="low">Low</option>
                                                        <option value="medium">Medium</option>
                                                        <option value="high">High</option>
                                                        <option value="urgent">Urgent</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div>
                                                <label className={`block text-sm mb-1 font-semibold ${
                                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                                }`}>Issue Summary</label>
                                                <input
                                                    type="text"
                                                    value={maintenanceForm.issue}
                                                    onChange={(e) => updateMaintenanceField('issue', e.target.value)}
                                                    className={`w-full p-3 rounded-xl border transition-all ${
                                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                    }`}
                                                    placeholder="e.g., AC not working, Leaky faucet"
                                                />
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Reported By</label>
                                                    <input
                                                        type="text"
                                                        value={maintenanceForm.reportedBy}
                                                        onChange={(e) => updateMaintenanceField('reportedBy', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                        placeholder="e.g., Guest, Housekeeping, Front Desk"
                                                    />
                                                </div>
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Assigned To</label>
                                                    <input
                                                        type="text"
                                                        value={maintenanceForm.assignedTo}
                                                        onChange={(e) => updateMaintenanceField('assignedTo', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                        placeholder="e.g., Mike Tech, John Plumber"
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <label className={`block text-sm mb-1 font-semibold ${
                                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                                }`}>Status</label>
                                                <select
                                                    value={maintenanceForm.status}
                                                    onChange={(e) => updateMaintenanceField('status', e.target.value)}
                                                    className={`w-full p-3 rounded-xl border transition-all ${
                                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                    }`}
                                                >
                                                    <option value="pending">Pending</option>
                                                    <option value="in-progress">In Progress</option>
                                                    <option value="completed">Completed</option>
                                                    <option value="cancelled">Cancelled</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className={`block text-sm mb-1 font-semibold ${
                                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                                }`}>Description</label>
                                                <textarea
                                                    value={maintenanceForm.description}
                                                    onChange={(e) => updateMaintenanceField('description', e.target.value)}
                                                    className={`w-full p-3 rounded-xl border transition-all h-24 ${
                                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                    }`}
                                                    placeholder="Detailed description of the issue..."
                                                />
                                            </div>
                                        </div>

                                        <div className="flex gap-3 mt-6">
                                            <button
                                                onClick={handleSaveMaintenanceRequest}
                                                className={`px-6 py-3 rounded-xl font-semibold transition-all shadow-sm hover:shadow-lg ${
                                                    isDark ? 'bg-orange-500 text-white hover:bg-orange-400' : 'bg-gradient-to-r from-orange-500 to-red-600 text-white hover:from-orange-600 hover:to-red-700 transform hover:scale-105'
                                                }`}
                                            >
                                                {editingMaintenanceRequest ? 'Update Request' : 'Create Request'}
                                            </button>
                                            <button
                                                onClick={() => setShowMaintenanceModal(false)}
                                                className={`px-6 py-3 rounded-xl transition-all shadow-sm hover:shadow-lg ${
                                                    isDark ? 'bg-slate-600 text-white hover:bg-slate-500' : 'bg-gradient-to-r from-gray-400 to-gray-500 text-white hover:from-gray-500 hover:to-gray-600 transform hover:scale-105'
                                                }`}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )
            case 'inventory':
                return (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className={`text-3xl font-black ${
                                isDark ? 'text-white' : 'text-black'
                            }`}>📦 Inventory Management</h2>
                            <button 
                                onClick={handleAddInventoryItem}
                                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg"
                            >
                                + Add Item
                            </button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                            <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl hover:scale-105 ${
                                isDark ? 'bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-400/30' : 'bg-gradient-to-br from-purple-100 to-violet-200 border-purple-400/50'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm font-semibold mb-1 ${
                                            isDark ? 'text-purple-400' : 'text-purple-700'
                                        }`}>Total Items</h3>
                                        <p className={`text-3xl font-black ${
                                            isDark ? 'text-white' : 'text-purple-800'
                                        }`}>{inventoryItems.length}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">📦</div>
                                </div>
                            </div>
                            <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl hover:scale-105 ${
                                isDark ? 'bg-gradient-to-br from-red-500/20 to-red-600/20 border-red-400/30' : 'bg-gradient-to-br from-red-100 to-pink-200 border-red-400/50'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm font-semibold mb-1 ${
                                            isDark ? 'text-red-400' : 'text-red-700'
                                        }`}>Low Stock</h3>
                                        <p className={`text-3xl font-black ${
                                            isDark ? 'text-white' : 'text-red-800'
                                        }`}>{inventoryItems.filter(i => i.stock <= i.minStock).length}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">⚠️</div>
                                </div>
                            </div>
                            <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl hover:scale-105 ${
                                isDark ? 'bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-400/30' : 'bg-gradient-to-br from-green-100 to-emerald-200 border-green-400/50'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm font-semibold mb-1 ${
                                            isDark ? 'text-green-400' : 'text-green-700'
                                        }`}>Categories</h3>
                                        <p className={`text-3xl font-black ${
                                            isDark ? 'text-white' : 'text-green-800'
                                        }`}>{new Set(inventoryItems.map(i => i.category)).size}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">🏷️</div>
                                </div>
                            </div>
                            <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl hover:scale-105 ${
                                isDark ? 'bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-400/30' : 'bg-gradient-to-br from-blue-100 to-indigo-200 border-blue-400/50'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm font-semibold mb-1 ${
                                            isDark ? 'text-blue-400' : 'text-blue-700'
                                        }`}>Total Value</h3>
                                        <p className={`text-3xl font-black ${
                                            isDark ? 'text-white' : 'text-blue-800'
                                        }`}>${inventoryItems.reduce((acc, item) => acc + (item.stock * parseFloat(item.cost.replace('$', ''))), 0).toLocaleString()}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">💰</div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700/50 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-slate-900/50">
                                        <tr className="text-gray-400 text-sm">
                                            <th className="p-4 text-left font-semibold">Item</th>
                                            <th className="p-4 text-left font-semibold">Category</th>
                                            <th className="p-4 text-left font-semibold">Stock Level</th>
                                            <th className="p-4 text-left font-semibold">Unit Cost</th>
                                            <th className="p-4 text-left font-semibold">Supplier</th>
                                            <th className="p-4 text-left font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {inventoryItems.map(item => (
                                            <tr key={item.id} className="border-t border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                                                <td className="p-4">
                                                    <div className="font-bold text-white">{item.item}</div>
                                                    <div className="text-sm text-gray-400">{item.unit}</div>
                                                </td>
                                                <td className="p-4">
                                                    <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-semibold">
                                                        {item.category}
                                                    </span>
                                                </td>
                                                <td className="p-4">
                                                    <div className="flex items-center gap-2">
                                                        <div className="font-bold text-white">{item.stock}</div>
                                                        <div className={`w-2 h-2 rounded-full ${
                                                            item.stock <= item.minStock ? 'bg-red-400' : 'bg-green-400'
                                                        }`}></div>
                                                    </div>
                                                    <div className="text-xs text-gray-400">Min: {item.minStock}</div>
                                                </td>
                                                <td className="p-4">
                                                    <div className="font-semibold text-green-400">{item.cost}</div>
                                                </td>
                                                <td className="p-4">
                                                    <div className="text-white">{item.supplier}</div>
                                                </td>
                                                <td className="p-4">
                                                    <div className="flex gap-2">
                                                        <button 
                                                            onClick={() => handleEditInventoryItem(item)}
                                                            className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-sm hover:bg-blue-500/30 transition-colors"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button 
                                                            onClick={() => handleDeleteInventoryItem(item.id)}
                                                            className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition-colors"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Inventory Modal */}
                        {showInventoryModal && (
                            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                                <div className={`rounded-2xl border max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl ${
                                    isDark ? 'bg-slate-800 border-slate-700' : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 border-blue-300/50 backdrop-blur-sm'
                                }`}>
                                    <div className="p-6">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className={`text-2xl font-bold ${
                                                isDark ? 'text-white' : 'text-black'
                                            }`}>
                                                {editingInventoryItem ? 'Edit Inventory Item' : 'Add New Inventory Item'}
                                            </h3>
                                            <button
                                                onClick={() => setShowInventoryModal(false)}
                                                className={`text-2xl ${
                                                    isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                                                }`}
                                            >
                                                ×
                                            </button>
                                        </div>
                                        
                                        <div className="space-y-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Item Name</label>
                                                    <input
                                                        type="text"
                                                        value={inventoryForm.item}
                                                        onChange={(e) => updateInventoryField('item', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                        placeholder="e.g., Towels"
                                                    />
                                                </div>
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Category</label>
                                                    <select
                                                        value={inventoryForm.category}
                                                        onChange={(e) => updateInventoryField('category', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                    >
                                                        <option value="">Select Category</option>
                                                        <option value="Linens">Linens</option>
                                                        <option value="Amenities">Amenities</option>
                                                        <option value="Supplies">Supplies</option>
                                                        <option value="Cleaning">Cleaning</option>
                                                        <option value="Food & Beverage">Food & Beverage</option>
                                                        <option value="Maintenance">Maintenance</option>
                                                        <option value="Electronics">Electronics</option>
                                                        <option value="Furniture">Furniture</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Current Stock</label>
                                                    <input
                                                        type="number"
                                                        value={inventoryForm.stock}
                                                        onChange={(e) => updateInventoryField('stock', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                        placeholder="e.g., 150"
                                                    />
                                                </div>
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Minimum Stock</label>
                                                    <input
                                                        type="number"
                                                        value={inventoryForm.minStock}
                                                        onChange={(e) => updateInventoryField('minStock', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                        placeholder="e.g., 50"
                                                    />
                                                </div>
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Unit</label>
                                                    <input
                                                        type="text"
                                                        value={inventoryForm.unit}
                                                        onChange={(e) => updateInventoryField('unit', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                        placeholder="e.g., pieces, bottles, rolls"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Unit Cost</label>
                                                    <input
                                                        type="text"
                                                        value={inventoryForm.cost}
                                                        onChange={(e) => updateInventoryField('cost', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                        placeholder="e.g., $12"
                                                    />
                                                </div>
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Supplier</label>
                                                    <input
                                                        type="text"
                                                        value={inventoryForm.supplier}
                                                        onChange={(e) => updateInventoryField('supplier', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                        placeholder="e.g., Linen Co"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex gap-3 mt-6">
                                            <button
                                                onClick={handleSaveInventoryItem}
                                                className={`px-6 py-3 rounded-xl font-semibold transition-all shadow-sm hover:shadow-lg ${
                                                    isDark ? 'bg-purple-500 text-white hover:bg-purple-400' : 'bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700 transform hover:scale-105'
                                                }`}
                                            >
                                                {editingInventoryItem ? 'Update Item' : 'Add Item'}
                                            </button>
                                            <button
                                                onClick={() => setShowInventoryModal(false)}
                                                className={`px-6 py-3 rounded-xl transition-all shadow-sm hover:shadow-lg ${
                                                    isDark ? 'bg-slate-600 text-white hover:bg-slate-500' : 'bg-gradient-to-r from-gray-400 to-gray-500 text-white hover:from-gray-500 hover:to-gray-600 transform hover:scale-105'
                                                }`}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )
            case 'marketing':
                return (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className={`text-3xl font-black ${
                                isDark ? 'text-white' : 'text-black'
                            }`}>📢 Marketing & Promotions</h2>
                            <button 
                                onClick={handleAddPromotion}
                                className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-bold hover:from-pink-600 hover:to-rose-600 transition-all duration-300 shadow-lg"
                            >
                                + Create Promotion
                            </button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl hover:scale-105 ${
                                isDark ? 'bg-gradient-to-br from-pink-500/20 to-pink-600/20 border-pink-400/30' : 'bg-gradient-to-br from-pink-100 to-rose-200 border-pink-400/50'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm font-semibold mb-1 ${
                                            isDark ? 'text-pink-400' : 'text-pink-700'
                                        }`}>Active Promos</h3>
                                        <p className={`text-3xl font-black ${
                                            isDark ? 'text-white' : 'text-pink-800'
                                        }`}>{promotions.filter(p => p.status === 'active').length}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">🎯</div>
                                </div>
                            </div>
                            <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl hover:scale-105 ${
                                isDark ? 'bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-400/30' : 'bg-gradient-to-br from-green-100 to-emerald-200 border-green-400/50'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm font-semibold mb-1 ${
                                            isDark ? 'text-green-400' : 'text-green-700'
                                        }`}>Total Usage</h3>
                                        <p className={`text-3xl font-black ${
                                            isDark ? 'text-white' : 'text-green-800'
                                        }`}>{promotions.reduce((acc, p) => acc + p.usage, 0)}</p>
                                    </div>
                                    <div className="text-4xl opacity-60">📊</div>
                                </div>
                            </div>
                            <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl hover:scale-105 ${
                                isDark ? 'bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-400/30' : 'bg-gradient-to-br from-blue-100 to-indigo-200 border-blue-400/50'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm font-semibold mb-1 ${
                                            isDark ? 'text-blue-400' : 'text-blue-700'
                                        }`}>Conversion</h3>
                                        <p className={`text-3xl font-black ${
                                            isDark ? 'text-white' : 'text-blue-800'
                                        }`}>12.5%</p>
                                    </div>
                                    <div className="text-4xl opacity-60">📈</div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700/50 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-slate-900/50">
                                        <tr className="text-gray-400 text-sm">
                                            <th className="p-4 text-left font-semibold">Promotion</th>
                                            <th className="p-4 text-left font-semibold">Discount</th>
                                            <th className="p-4 text-left font-semibold">Code</th>
                                            <th className="p-4 text-left font-semibold">Valid Period</th>
                                            <th className="p-4 text-left font-semibold">Usage</th>
                                            <th className="p-4 text-left font-semibold">Status</th>
                                            <th className="p-4 text-left font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {promotions.map(promo => (
                                            <tr key={promo.id} className="border-t border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                                                <td className="p-4">
                                                    <div className="font-bold text-white">{promo.name}</div>
                                                </td>
                                                <td className="p-4">
                                                    <div className="font-bold text-green-400">{promo.discount}</div>
                                                </td>
                                                <td className="p-4">
                                                    <div className="font-mono bg-slate-700 px-2 py-1 rounded text-amber-400 text-sm">{promo.code}</div>
                                                </td>
                                                <td className="p-4">
                                                    <div className="text-sm text-gray-300">{promo.validFrom}</div>
                                                    <div className="text-sm text-gray-400">to {promo.validTo}</div>
                                                </td>
                                                <td className="p-4">
                                                    <div className="font-bold text-blue-400">{promo.usage} times</div>
                                                </td>
                                                <td className="p-4">
                                                    <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-semibold">
                                                        {promo.status}
                                                    </span>
                                                </td>
                                                <td className="p-4">
                                                    <div className="flex gap-2">
                                                        <button 
                                                            onClick={() => handleEditPromotion(promo)}
                                                            className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-sm hover:bg-blue-500/30 transition-colors"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button 
                                                            onClick={() => handleDeletePromotion(promo.id)}
                                                            className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition-colors"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Promotion Modal */}
                        {showPromotionModal && (
                            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                                <div className={`rounded-2xl border max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl ${
                                    isDark ? 'bg-slate-800 border-slate-700' : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 border-blue-300/50 backdrop-blur-sm'
                                }`}>
                                    <div className="p-6">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className={`text-2xl font-bold ${
                                                isDark ? 'text-white' : 'text-black'
                                            }`}>
                                                {editingPromotion ? 'Edit Promotion' : 'Create New Promotion'}
                                            </h3>
                                            <button
                                                onClick={() => setShowPromotionModal(false)}
                                                className={`text-2xl ${
                                                    isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                                                }`}
                                            >
                                                ×
                                            </button>
                                        </div>
                                        
                                        <div className="space-y-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Promotion Name</label>
                                                    <input
                                                        type="text"
                                                        value={promotionForm.name}
                                                        onChange={(e) => updatePromotionField('name', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                        placeholder="e.g., Weekend Getaway"
                                                    />
                                                </div>
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Discount</label>
                                                    <input
                                                        type="text"
                                                        value={promotionForm.discount}
                                                        onChange={(e) => updatePromotionField('discount', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                        placeholder="e.g., 25% or $100"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Promo Code</label>
                                                    <input
                                                        type="text"
                                                        value={promotionForm.code}
                                                        onChange={(e) => updatePromotionField('code', e.target.value.toUpperCase())}
                                                        className={`w-full p-3 rounded-xl border transition-all font-mono ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                        placeholder="e.g., WEEKEND25"
                                                    />
                                                </div>
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Max Usage</label>
                                                    <input
                                                        type="number"
                                                        value={promotionForm.maxUsage}
                                                        onChange={(e) => updatePromotionField('maxUsage', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                        placeholder="e.g., 100"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Valid From</label>
                                                    <input
                                                        type="date"
                                                        value={promotionForm.validFrom}
                                                        onChange={(e) => updatePromotionField('validFrom', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                    />
                                                </div>
                                                <div>
                                                    <label className={`block text-sm mb-1 font-semibold ${
                                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                                    }`}>Valid To</label>
                                                    <input
                                                        type="date"
                                                        value={promotionForm.validTo}
                                                        onChange={(e) => updatePromotionField('validTo', e.target.value)}
                                                        className={`w-full p-3 rounded-xl border transition-all ${
                                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                        }`}
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <label className={`block text-sm mb-1 font-semibold ${
                                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                                }`}>Description</label>
                                                <textarea
                                                    value={promotionForm.description}
                                                    onChange={(e) => updatePromotionField('description', e.target.value)}
                                                    className={`w-full p-3 rounded-xl border transition-all h-24 ${
                                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                    }`}
                                                    placeholder="Describe the promotion details..."
                                                />
                                            </div>

                                            <div>
                                                <label className={`block text-sm mb-1 font-semibold ${
                                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                                }`}>Status</label>
                                                <select
                                                    value={promotionForm.status}
                                                    onChange={(e) => updatePromotionField('status', e.target.value)}
                                                    className={`w-full p-3 rounded-xl border transition-all ${
                                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                                    }`}
                                                >
                                                    <option value="active">Active</option>
                                                    <option value="inactive">Inactive</option>
                                                    <option value="expired">Expired</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="flex gap-3 mt-6">
                                            <button
                                                onClick={handleSavePromotion}
                                                className={`px-6 py-3 rounded-xl font-semibold transition-all shadow-sm hover:shadow-lg ${
                                                    isDark ? 'bg-pink-500 text-white hover:bg-pink-400' : 'bg-gradient-to-r from-pink-500 to-rose-600 text-white hover:from-pink-600 hover:to-rose-700 transform hover:scale-105'
                                                }`}
                                            >
                                                {editingPromotion ? 'Update Promotion' : 'Create Promotion'}
                                            </button>
                                            <button
                                                onClick={() => setShowPromotionModal(false)}
                                                className={`px-6 py-3 rounded-xl transition-all shadow-sm hover:shadow-lg ${
                                                    isDark ? 'bg-slate-600 text-white hover:bg-slate-500' : 'bg-gradient-to-r from-gray-400 to-gray-500 text-white hover:from-gray-500 hover:to-gray-600 transform hover:scale-105'
                                                }`}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )
            case 'ai-insights':
                return <AIReviewAnalyzer isAdmin={true} />
            case 'settings':
                return (
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 mb-6">
                            <button
                                onClick={() => {
                                    setActiveSection('dashboard')
                                    window.scrollTo(0, 0)
                                }}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                                    isDark ? 'text-amber-400 hover:bg-amber-400/10' : 'text-blue-600 hover:bg-blue-50'
                                }`}
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                </svg>
                                Back
                            </button>
                            <h2 className={`text-3xl font-black ${
                                isDark ? 'text-white' : 'text-black'
                            }`}>⚙️ System Settings</h2>
                        </div>

                        {/* Hotel Information */}
                        <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl ${
                            isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 border-blue-300/50'
                        }`}>
                            <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${
                                isDark ? 'text-white' : 'text-black'
                            }`}>
                                🏨 Hotel Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className={`block text-sm mb-1 font-semibold ${
                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                    }`}>Hotel Name</label>
                                    <input
                                        type="text"
                                        value={hotelSettings.name}
                                        onChange={(e) => setHotelSettings({...hotelSettings, name: e.target.value})}
                                        className={`w-full p-3 rounded-xl border transition-all ${
                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                        }`}
                                    />
                                </div>
                                <div>
                                    <label className={`block text-sm mb-1 font-semibold ${
                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                    }`}>Phone Number</label>
                                    <input
                                        type="text"
                                        value={hotelSettings.phone}
                                        onChange={(e) => setHotelSettings({...hotelSettings, phone: e.target.value})}
                                        className={`w-full p-3 rounded-xl border transition-all ${
                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                        }`}
                                    />
                                </div>
                            </div>
                            <div className="mt-4">
                                <label className={`block text-sm mb-1 font-semibold ${
                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                }`}>Hotel Address</label>
                                <input
                                    type="text"
                                    value={hotelSettings.address}
                                    onChange={(e) => setHotelSettings({...hotelSettings, address: e.target.value})}
                                    className={`w-full p-3 rounded-xl border transition-all ${
                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                    }`}
                                />
                            </div>
                        </div>

                        {/* Operational Settings */}
                        <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl ${
                            isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 border-blue-300/50'
                        }`}>
                            <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${
                                isDark ? 'text-white' : 'text-black'
                            }`}>
                                🕐 Operational Hours
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className={`block text-sm mb-1 font-semibold ${
                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                    }`}>Check-in Time</label>
                                    <input
                                        type="time"
                                        value={(() => {
                                            const timeStr = hotelSettings.checkInTime
                                            const [time, period] = timeStr.split(' ')
                                            const [hours, minutes] = time.split(':')
                                            let hour24 = parseInt(hours)
                                            if (period === 'PM' && hour24 !== 12) hour24 += 12
                                            if (period === 'AM' && hour24 === 12) hour24 = 0
                                            return `${hour24.toString().padStart(2, '0')}:${minutes}`
                                        })()}
                                        onChange={(e) => {
                                            const time = e.target.value
                                            const [hours, minutes] = time.split(':')
                                            const hour24 = parseInt(hours)
                                            const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24
                                            const ampm = hour24 >= 12 ? 'PM' : 'AM'
                                            setHotelSettings({...hotelSettings, checkInTime: `${hour12}:${minutes} ${ampm}`})
                                        }}
                                        className={`w-full p-3 rounded-xl border transition-all ${
                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                        }`}
                                    />
                                </div>
                                <div>
                                    <label className={`block text-sm mb-1 font-semibold ${
                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                    }`}>Check-out Time</label>
                                    <input
                                        type="time"
                                        value={(() => {
                                            const timeStr = hotelSettings.checkOutTime
                                            const [time, period] = timeStr.split(' ')
                                            const [hours, minutes] = time.split(':')
                                            let hour24 = parseInt(hours)
                                            if (period === 'PM' && hour24 !== 12) hour24 += 12
                                            if (period === 'AM' && hour24 === 12) hour24 = 0
                                            return `${hour24.toString().padStart(2, '0')}:${minutes}`
                                        })()}
                                        onChange={(e) => {
                                            const time = e.target.value
                                            const [hours, minutes] = time.split(':')
                                            const hour24 = parseInt(hours)
                                            const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24
                                            const ampm = hour24 >= 12 ? 'PM' : 'AM'
                                            setHotelSettings({...hotelSettings, checkOutTime: `${hour12}:${minutes} ${ampm}`})
                                        }}
                                        className={`w-full p-3 rounded-xl border transition-all ${
                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-900 border-blue-300 focus:border-blue-500 focus:shadow-lg'
                                        }`}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Notification Settings */}
                        <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl ${
                            isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 border-blue-300/50'
                        }`}>
                            <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${
                                isDark ? 'text-white' : 'text-black'
                            }`}>
                                🔔 Notification Preferences
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Email notifications for new bookings</span>
                                    <input 
                                        type="checkbox" 
                                        checked={notifications.emailBookings}
                                        onChange={() => handleNotificationChange('emailBookings')}
                                        className="w-5 h-5 text-blue-600" 
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>SMS alerts for maintenance requests</span>
                                    <input 
                                        type="checkbox" 
                                        checked={notifications.smsMaintenace}
                                        onChange={() => handleNotificationChange('smsMaintenace')}
                                        className="w-5 h-5 text-blue-600" 
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Low inventory alerts</span>
                                    <input 
                                        type="checkbox" 
                                        checked={notifications.lowInventory}
                                        onChange={() => handleNotificationChange('lowInventory')}
                                        className="w-5 h-5 text-blue-600" 
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Security Settings */}
                        <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl ${
                            isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 border-blue-300/50'
                        }`}>
                            <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${
                                isDark ? 'text-white' : 'text-black'
                            }`}>
                                🔒 Security & Access
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <button 
                                    onClick={() => setShowPasswordModal(true)}
                                    className={`p-4 rounded-xl border-2 border-dashed transition-all hover:scale-105 ${
                                        isDark ? 'border-blue-400/50 hover:border-blue-400 hover:bg-blue-500/10' : 'border-blue-300 hover:border-blue-500 hover:bg-blue-50'
                                    }`}
                                >
                                    <div className="text-2xl mb-2">🔑</div>
                                    <div className={`font-semibold ${
                                        isDark ? 'text-blue-400' : 'text-blue-600'
                                    }`}>Change Password</div>
                                </button>
                                <button className={`p-4 rounded-xl border-2 border-dashed transition-all hover:scale-105 ${
                                    isDark ? 'border-green-400/50 hover:border-green-400 hover:bg-green-500/10' : 'border-green-300 hover:border-green-500 hover:bg-green-50'
                                }`}>
                                    <div className="text-2xl mb-2">👥</div>
                                    <div className={`font-semibold ${
                                        isDark ? 'text-green-400' : 'text-green-600'
                                    }`}>Manage Admin Users</div>
                                </button>
                            </div>
                        </div>

                        {/* Data Management */}
                        <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl ${
                            isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 border-blue-300/50'
                        }`}>
                            <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${
                                isDark ? 'text-white' : 'text-black'
                            }`}>
                                💾 Data Management
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <button 
                                    onClick={handleExportData}
                                    className={`p-4 rounded-xl border-2 border-dashed transition-all hover:scale-105 ${
                                        isDark ? 'border-purple-400/50 hover:border-purple-400 hover:bg-purple-500/10' : 'border-purple-300 hover:border-purple-500 hover:bg-purple-50'
                                    }`}
                                >
                                    <div className="text-2xl mb-2">📤</div>
                                    <div className={`font-semibold ${
                                        isDark ? 'text-purple-400' : 'text-purple-600'
                                    }`}>Export Data</div>
                                </button>
                                <button 
                                    onClick={handleBackupSystem}
                                    className={`p-4 rounded-xl border-2 border-dashed transition-all hover:scale-105 ${
                                        isDark ? 'border-blue-400/50 hover:border-blue-400 hover:bg-blue-500/10' : 'border-blue-300 hover:border-blue-500 hover:bg-blue-50'
                                    }`}
                                >
                                    <div className="text-2xl mb-2">💾</div>
                                    <div className={`font-semibold ${
                                        isDark ? 'text-blue-400' : 'text-blue-600'
                                    }`}>Backup System</div>
                                </button>
                                <button onClick={handleResetInventory} className={`p-4 rounded-xl border-2 border-dashed transition-all hover:scale-105 ${
                                    isDark ? 'border-amber-400/50 hover:border-amber-400 hover:bg-amber-500/10' : 'border-amber-300 hover:border-amber-500 hover:bg-amber-50'
                                }`}>
                                    <div className="text-2xl mb-2">🔄</div>
                                    <div className={`font-semibold ${
                                        isDark ? 'text-amber-400' : 'text-amber-600'
                                    }`}>Reset Inventory</div>
                                </button>
                            </div>
                        </div>

                        {/* Save & Logout */}
                        <div className="flex gap-4">
                            <button
                                onClick={() => {
                                    localStorage.setItem('hotelSettings', JSON.stringify(hotelSettings))
                                    localStorage.setItem('hotelNotifications', JSON.stringify(notifications))
                                    alert('All settings saved successfully!')
                                }}
                                className={`flex-1 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl ${
                                    isDark ? 'bg-green-500 text-white hover:bg-green-400' : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 transform hover:scale-105'
                                }`}
                            >
                                💾 Save All Settings
                            </button>
                            <button onClick={handleLogout} className={`flex-1 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl ${
                                isDark ? 'bg-red-500 text-white hover:bg-red-400' : 'bg-gradient-to-r from-red-500 to-pink-600 text-white hover:from-red-600 hover:to-pink-700 transform hover:scale-105'
                            }`}>
                                🚪 Logout
                            </button>
                        </div>

                        {/* Password Change Modal */}
                        {showPasswordModal && (
                            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                                <div className={`rounded-2xl border max-w-md w-full shadow-2xl ${
                                    isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'
                                }`}>
                                    <div className="p-6">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className={`text-xl font-bold ${
                                                isDark ? 'text-white' : 'text-black'
                                            }`}>Change Password</h3>
                                            <button
                                                onClick={() => setShowPasswordModal(false)}
                                                className={`text-2xl ${
                                                    isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                                                }`}
                                            >
                                                ×
                                            </button>
                                        </div>
                                        
                                        <div className="space-y-4">
                                            <div>
                                                <label className={`block text-sm mb-1 font-semibold ${
                                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                                }`}>Current Password</label>
                                                <input
                                                    type="password"
                                                    value={passwordForm.currentPassword}
                                                    onChange={(e) => setPasswordForm(prev => ({...prev, currentPassword: e.target.value}))}
                                                    className={`w-full p-3 rounded-xl border ${
                                                        isDark ? 'bg-slate-700 text-white border-slate-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                                                    }`}
                                                />
                                            </div>
                                            <div>
                                                <label className={`block text-sm mb-1 font-semibold ${
                                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                                }`}>New Password</label>
                                                <input
                                                    type="password"
                                                    value={passwordForm.newPassword}
                                                    onChange={(e) => setPasswordForm(prev => ({...prev, newPassword: e.target.value}))}
                                                    className={`w-full p-3 rounded-xl border ${
                                                        isDark ? 'bg-slate-700 text-white border-slate-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                                                    }`}
                                                />
                                            </div>
                                            <div>
                                                <label className={`block text-sm mb-1 font-semibold ${
                                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                                }`}>Confirm New Password</label>
                                                <input
                                                    type="password"
                                                    value={passwordForm.confirmPassword}
                                                    onChange={(e) => setPasswordForm(prev => ({...prev, confirmPassword: e.target.value}))}
                                                    className={`w-full p-3 rounded-xl border ${
                                                        isDark ? 'bg-slate-700 text-white border-slate-600' : 'bg-gray-50 text-gray-900 border-gray-300'
                                                    }`}
                                                />
                                            </div>
                                        </div>

                                        <div className="flex gap-3 mt-6">
                                            <button
                                                onClick={handlePasswordChange}
                                                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-400"
                                            >
                                                Change Password
                                            </button>
                                            <button
                                                onClick={() => setShowPasswordModal(false)}
                                                className="flex-1 px-4 py-2 bg-gray-500 text-white rounded-xl font-semibold hover:bg-gray-400"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )
            default:
                return (
                    <div>
                        <h1 className={`text-4xl font-black mb-8 ${
                            isDark ? 'text-white' : 'text-black'
                        }`}>Dashboard Overview</h1>
                        
                        {/* Quick Info Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
                            <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl hover:scale-105 ${
                                isDark ? 'bg-slate-800/50 border-blue-400/20' : 'bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-300/50'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm mb-1 font-semibold ${
                                            isDark ? 'text-gray-400' : 'text-black'
                                        }`}>Total Bookings</h3>
                                        <p className={`text-3xl font-bold ${
                                            isDark ? 'text-blue-400' : 'text-black'
                                        }`}>{bookings.length}</p>
                                    </div>
                                    <span className="text-4xl opacity-60">📋</span>
                                </div>
                            </div>
                            
                            <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl hover:scale-105 ${
                                isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-gradient-to-br from-amber-50 to-orange-100 border-amber-300/50'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm mb-1 font-semibold ${
                                            isDark ? 'text-gray-400' : 'text-black'
                                        }`}>Rooms Available</h3>
                                        <p className={`text-3xl font-bold ${
                                            isDark ? 'text-amber-400' : 'text-black'
                                        }`}>{Object.values(inventory).reduce((acc, curr) => acc + curr, 0)}</p>
                                    </div>
                                    <span className="text-4xl opacity-60">🏨</span>
                                </div>
                            </div>
                            
                            <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl hover:scale-105 ${
                                isDark ? 'bg-slate-800/50 border-green-400/20' : 'bg-gradient-to-br from-green-50 to-emerald-100 border-green-300/50'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm mb-1 font-semibold ${
                                            isDark ? 'text-gray-400' : 'text-black'
                                        }`}>Guests Staying</h3>
                                        <p className={`text-3xl font-bold ${
                                            isDark ? 'text-green-400' : 'text-black'
                                        }`}>{bookings.filter(b => {
                                            const today = new Date().toISOString().split('T')[0]
                                            return b.checkIn <= today && b.checkOut > today
                                        }).length}</p>
                                    </div>
                                    <span className="text-4xl opacity-60">👥</span>
                                </div>
                            </div>
                            
                            <div className={`p-6 rounded-2xl border shadow-lg transition-all hover:shadow-xl hover:scale-105 ${
                                isDark ? 'bg-slate-800/50 border-purple-400/20' : 'bg-gradient-to-br from-purple-50 to-violet-100 border-purple-300/50'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className={`text-sm mb-1 font-semibold ${
                                            isDark ? 'text-gray-400' : 'text-black'
                                        }`}>Total Earnings</h3>
                                        <p className={`text-3xl font-bold ${
                                            isDark ? 'text-purple-400' : 'text-black'
                                        }`}>${bookings.reduce((acc, curr) => acc + (curr.totalPrice || 0), 0).toLocaleString()}</p>
                                    </div>
                                    <span className="text-4xl opacity-60">💰</span>
                                </div>
                            </div>
                        </div>
                        
                        {/* Quick Actions */}
                        <div className="mb-8">
                            <h3 className={`text-xl md:text-2xl font-bold mb-6 ${
                                isDark ? 'text-white' : 'text-black'
                            }`}>⚡ Quick Actions</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                                <button
                                    onClick={() => navigateToSection('rooms')}
                                    className="group p-4 md:p-6 bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-400/30 rounded-2xl hover:border-amber-400/60 hover:from-amber-500/20 hover:to-orange-500/20 transition-all duration-300 text-left transform hover:scale-105"
                                >
                                    <div className="flex flex-col sm:flex-row items-center gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                            🏨
                                        </div>
                                        <div className="text-center sm:text-left">
                                            <h4 className={`font-bold text-base md:text-lg ${
                                                isDark ? 'text-white' : 'text-gray-900'
                                            }`}>Manage Rooms</h4>
                                            <p className={`text-xs md:text-sm ${
                                                isDark ? 'text-amber-400' : 'text-amber-600'
                                            }`}>Add or update rooms</p>
                                        </div>
                                    </div>
                                </button>
                                
                                <button
                                    onClick={() => navigateToSection('bookings')}
                                    className="group p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-400/30 rounded-2xl hover:border-blue-400/60 hover:from-blue-500/20 hover:to-cyan-500/20 transition-all duration-300 text-left transform hover:scale-105"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                            📋
                                        </div>
                                        <div>
                                            <h4 className={`font-bold text-lg ${
                                                isDark ? 'text-white' : 'text-gray-900'
                                            }`}>View Bookings</h4>
                                            <p className={`text-sm ${
                                                isDark ? 'text-blue-400' : 'text-blue-600'
                                            }`}>Manage reservations</p>
                                        </div>
                                    </div>
                                </button>
                                
                                <button
                                    onClick={() => navigateToSection('staff')}
                                    className="group p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-400/30 rounded-2xl hover:border-purple-400/60 hover:from-purple-500/20 hover:to-pink-500/20 transition-all duration-300 text-left transform hover:scale-105"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                            👨‍💼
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
                                
                                <button
                                    onClick={() => navigateToSection('reports')}
                                    className="group p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-400/30 rounded-2xl hover:border-green-400/60 hover:from-green-500/20 hover:to-emerald-500/20 transition-all duration-300 text-left transform hover:scale-105"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                            📈
                                        </div>
                                        <div>
                                            <h4 className={`font-bold text-lg ${
                                                isDark ? 'text-white' : 'text-gray-900'
                                            }`}>View Reports</h4>
                                            <p className={`text-sm ${
                                                isDark ? 'text-green-400' : 'text-green-600'
                                            }`}>Analytics & insights</p>
                                        </div>
                                    </div>
                                </button>
                            </div>
                        </div>
                        
                        {/* Recent Activity */}
                        <div>
                            <h3 className={`text-xl font-bold mb-4 ${
                                isDark ? 'text-gray-400' : 'text-black'
                            }`}>Recent Activity</h3>
                            <div className={`p-6 rounded-2xl border shadow-lg ${
                                isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 border-blue-300/50 backdrop-blur-sm'
                            }`}>
                                {bookings.length === 0 ? (
                                    <p className={`text-center ${
                                        isDark ? 'text-gray-400' : 'text-gray-600'
                                    }`}>No recent bookings</p>
                                ) : (
                                    <div className="space-y-3">
                                        {bookings.slice(0, 5).map((booking, idx) => (
                                            <div key={idx} className={`flex items-center justify-between p-3 rounded-lg ${
                                                isDark ? 'bg-slate-700/30' : 'bg-blue-50'
                                            }`}>
                                                <div>
                                                    <p className={`font-semibold ${
                                                        isDark ? 'text-white' : 'text-gray-900'
                                                    }`}>{booking.name}</p>
                                                    <p className={`text-sm ${
                                                        isDark ? 'text-gray-400' : 'text-gray-600'
                                                    }`}>{booking.roomName} • ${booking.totalPrice}</p>
                                                </div>
                                                <span className={`text-xs ${
                                                    isDark ? 'text-gray-500' : 'text-gray-500'
                                                }`}>{booking.checkIn}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )
        }
    }

    return (
        <div className="min-h-screen" style={{ backgroundColor: colors.bg.primary, color: colors.text.primary }}>
            {/* Header */}
            <header className="relative z-50 border-b border-amber-400/20" style={{ backgroundColor: colors.bg.secondary }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        <div onClick={() => navigate('/')} className="cursor-pointer hover:opacity-80 transition-opacity duration-300">
                            <BrandLogo size="default" />
                        </div>
                        
                        <nav className="hidden md:flex space-x-8">
                            <button onClick={() => navigate('/')} className="text-gray-300 hover:text-amber-400 transition-colors font-medium">Home</button>
                            <button onClick={() => navigate('/rooms')} className="text-gray-300 hover:text-amber-400 transition-colors font-medium">Rooms</button>
                            <button onClick={() => navigate('/about')} className="text-gray-300 hover:text-amber-400 transition-colors font-medium">About</button>
                            <button onClick={() => navigate('/contact')} className="text-gray-300 hover:text-amber-400 transition-colors font-medium">Contact</button>
                            <button onClick={() => navigate('/blog')} className="text-gray-300 hover:text-amber-400 transition-colors font-medium">Blog</button>
                        </nav>
                        
                        <div className="flex items-center gap-2 md:gap-4">
                            <button
                                onClick={handleLogout}
                                className={`lg:hidden p-2 rounded-lg transition-colors ${
                                    isDark ? 'text-red-400 hover:bg-red-400/10' : 'text-red-600 hover:bg-red-50'
                                }`}
                                title="Logout"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                            </button>
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className={`lg:hidden p-2 rounded-lg transition-colors ${
                                    isDark ? 'text-amber-400 hover:bg-amber-400/10' : 'text-blue-600 hover:bg-blue-50'
                                }`}
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    {isMobileMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                            <ThemeToggle />
                            <span className="hidden sm:block text-sm font-bold" style={{ color: colors?.accent?.primary || '#f59e0b' }}>ADMIN PANEL</span>
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex">
            {/* Sidebar */}
            <div className="hidden lg:flex w-64 flex-col" style={{ backgroundColor: colors.bg.secondary, borderRight: `1px solid ${isDark ? 'rgba(251, 191, 36, 0.2)' : 'rgba(99, 102, 241, 0.2)'}` }}>
                {/* Logo */}
                <div className="p-6" style={{ borderBottom: `1px solid ${isDark ? 'rgba(251, 191, 36, 0.2)' : 'rgba(99, 102, 241, 0.2)'}` }}>
                    <div onClick={() => navigate('/')} className="cursor-pointer hover:opacity-80 transition-opacity duration-300 flex items-center gap-2">
                        <BrandLogo size="default" />
                        <span className="text-sm font-bold" style={{ color: colors?.accent?.primary || '#f59e0b' }}>ADMIN</span>
                    </div>
                </div>
                
                {/* Menu Items */}
                <nav className="flex-1 p-4">
                    <ul className="space-y-2">
                        {menuItems.map((item) => (
                            <li key={item.id}>
                                <button
                                    onClick={() => navigateToSection(item.id)}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left relative"
                                    style={{
                                        backgroundColor: activeSection === item.id ? (isDark ? 'rgba(251, 191, 36, 0.2)' : 'rgba(99, 102, 241, 0.2)') : 'transparent',
                                        color: activeSection === item.id ? (colors?.accent?.primary || '#f59e0b') : (colors?.text?.secondary || '#9ca3af'),
                                        border: activeSection === item.id ? `1px solid ${isDark ? 'rgba(251, 191, 36, 0.5)' : 'rgba(99, 102, 241, 0.5)'}` : '1px solid transparent'
                                    }}
                                    onMouseEnter={(e) => {
                                        if (activeSection !== item.id && e.currentTarget) {
                                            e.currentTarget.style.backgroundColor = isDark ? 'rgba(30, 41, 59, 1)' : 'rgba(241, 245, 249, 1)'
                                            e.currentTarget.style.color = colors?.text?.primary || '#ffffff'
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (activeSection !== item.id && e.currentTarget) {
                                            e.currentTarget.style.backgroundColor = 'transparent'
                                            e.currentTarget.style.color = colors?.text?.secondary || '#9ca3af'
                                        }
                                    }}
                                >
                                    <span className="text-lg">{item.icon}</span>
                                    <span className="font-medium">{item.label}</span>
                                    {item.badge > 0 && (
                                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                                            {item.badge}
                                        </span>
                                    )}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
                
                {/* Logout */}
                <div className="p-4" style={{ borderTop: `1px solid ${isDark ? 'rgba(251, 191, 36, 0.2)' : 'rgba(99, 102, 241, 0.2)'}` }}>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors"
                        style={{
                            backgroundColor: 'rgba(239, 68, 68, 0.2)',
                            color: '#f87171',
                            border: '1px solid rgba(239, 68, 68, 0.5)'
                        }}
                        onMouseEnter={(e) => e.currentTarget && (e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.3)')}
                        onMouseLeave={(e) => e.currentTarget && (e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.2)')}
                    >
                        <span className="text-lg">🚪</span>
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-4 lg:p-8 min-w-0 overflow-hidden">
                <div className="max-w-full">
                    {renderContent()}
                </div>
            </div>
            
            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}>
                    <div className="w-64 h-full" style={{ backgroundColor: colors.bg.secondary }} onClick={(e) => e.stopPropagation()}>
                        {/* Mobile Logo */}
                        <div className="p-6" style={{ borderBottom: `1px solid ${isDark ? 'rgba(251, 191, 36, 0.2)' : 'rgba(99, 102, 241, 0.2)'}` }}>
                            <div className="flex items-center gap-2">
                                <BrandLogo size="default" />
                                <span className="text-sm font-bold" style={{ color: colors?.accent?.primary || '#f59e0b' }}>ADMIN</span>
                            </div>
                        </div>
                        
                        {/* Mobile Menu Items */}
                        <nav className="flex-1 p-4">
                            <ul className="space-y-2">
                                {menuItems.map((item) => (
                                    <li key={item.id}>
                                        <button
                                            onClick={() => {
                                                navigateToSection(item.id)
                                                setIsMobileMenuOpen(false)
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left relative"
                                            style={{
                                                backgroundColor: activeSection === item.id ? (isDark ? 'rgba(251, 191, 36, 0.2)' : 'rgba(99, 102, 241, 0.2)') : 'transparent',
                                                color: activeSection === item.id ? (colors?.accent?.primary || '#f59e0b') : (colors?.text?.secondary || '#9ca3af'),
                                                border: activeSection === item.id ? `1px solid ${isDark ? 'rgba(251, 191, 36, 0.5)' : 'rgba(99, 102, 241, 0.5)'}` : '1px solid transparent'
                                            }}
                                        >
                                            <span className="text-lg">{item.icon}</span>
                                            <span className="font-medium">{item.label}</span>
                                            {item.badge > 0 && (
                                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                                                    {item.badge}
                                                </span>
                                            )}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                            
                            {/* Mobile Logout */}
                            <div className="p-4" style={{ borderTop: `1px solid ${isDark ? 'rgba(251, 191, 36, 0.2)' : 'rgba(99, 102, 241, 0.2)'}` }}>
                                <button
                                    onClick={() => {
                                        handleLogout()
                                        setIsMobileMenuOpen(false)
                                    }}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors"
                                    style={{
                                        backgroundColor: 'rgba(239, 68, 68, 0.2)',
                                        color: '#f87171',
                                        border: '1px solid rgba(239, 68, 68, 0.5)'
                                    }}
                                >
                                    <span className="text-lg">🚪</span>
                                    <span className="font-medium">Logout</span>
                                </button>
                            </div>
                        </nav>
                    </div>
                </div>
            )}
            
            <LiveChat />
        </div>
        </div>
    )
}

// Room Management Component
function RoomManagement({ rooms, setRooms, inventory, handleUpdateInventory, goBackToDashboard, isDark }) {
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

    const handleAddRoom = () => {
        setEditingRoom(null)
        setRoomForm({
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
        setShowRoomModal(true)
    }

    const handleEditRoom = (room) => {
        setEditingRoom(room)
        setRoomForm({
            ...room,
            price: room.price.replace('$', ''),
            images: room.images.length ? room.images : [''],
            features: room.features.length ? room.features : ['']
        })
        setShowRoomModal(true)
    }

    const handleSaveRoom = () => {
        const roomData = {
            ...roomForm,
            id: editingRoom?.id || Math.max(...rooms.map(r => r.id), -1) + 1,
            price: `$${roomForm.price}`,
            images: roomForm.images.filter(img => img.trim()),
            features: roomForm.features.filter(feat => feat.trim()),
            totalUnits: parseInt(roomForm.totalUnits) || 1
        }

        if (editingRoom) {
            setRooms(rooms.map(room => room.id === editingRoom.id ? roomData : room))
        } else {
            setRooms([...rooms, roomData])
        }
        setShowRoomModal(false)
    }

    const handleDeleteRoom = (roomId) => {
        if (confirm('Are you sure you want to delete this room?')) {
            setRooms(rooms.filter(room => room.id !== roomId))
        }
    }

    const updateFormField = (field, value) => {
        setRoomForm(prev => ({ ...prev, [field]: value }))
    }

    const updateArrayField = (field, index, value) => {
        setRoomForm(prev => ({
            ...prev,
            [field]: prev[field].map((item, i) => i === index ? value : item)
        }))
    }

    const addArrayField = (field) => {
        setRoomForm(prev => ({
            ...prev,
            [field]: [...prev[field], '']
        }))
    }

    const removeArrayField = (field, index) => {
        setRoomForm(prev => ({
            ...prev,
            [field]: prev[field].filter((_, i) => i !== index)
        }))
    }

    return (
        <div className="w-full max-w-full overflow-hidden space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-4 min-w-0">
                    <button
                        onClick={goBackToDashboard}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors shrink-0 ${
                            isDark ? 'text-amber-400 hover:bg-amber-400/10' : 'text-blue-600 hover:bg-blue-50'
                        }`}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                        <span className="hidden sm:inline">Back</span>
                    </button>
                    <h2 className={`text-lg sm:text-2xl font-bold truncate ${
                        isDark ? 'text-white' : 'text-gray-900'
                    }`}>Room Management</h2>
                </div>
                <button
                    onClick={handleAddRoom}
                    className="px-4 py-2 bg-amber-500 text-slate-900 rounded-lg font-semibold hover:bg-amber-400 transition-colors shrink-0 w-full sm:w-auto"
                >
                    + Add Room
                </button>
            </div>

            <div className="grid gap-4 w-full">
                {rooms.map((room) => (
                    <div key={room.id} className={`rounded-2xl p-4 md:p-6 border w-full overflow-hidden shadow-lg transition-all hover:shadow-xl ${
                        isDark ? 'bg-slate-800 border-slate-700' : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 border-blue-300/50 backdrop-blur-sm'
                    }`}>
                        <div className="flex flex-col lg:flex-row justify-between items-start gap-4">
                            <div className="flex-1 min-w-0 w-full">
                                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3">
                                    <h3 className={`text-lg md:text-xl font-bold truncate ${
                                        isDark ? 'text-white' : 'text-gray-900'
                                    }`}>{room.name}</h3>
                                    <span className={`px-2 py-1 rounded text-xs font-semibold shrink-0 ${
                                        room.available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                    }`}>
                                        {room.available ? 'Available' : 'Unavailable'}
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-sm mb-3">
                                    <div className="min-w-0">
                                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Price:</span>
                                        <p className={`font-semibold truncate ${
                                            isDark ? 'text-amber-400' : 'text-blue-600'
                                        }`}>{room.price}</p>
                                    </div>
                                    <div className="min-w-0">
                                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Size:</span>
                                        <p className={`truncate ${
                                            isDark ? 'text-white' : 'text-gray-900'
                                        }`}>{room.size}</p>
                                    </div>
                                    <div className="min-w-0">
                                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Bed:</span>
                                        <p className={`truncate ${
                                            isDark ? 'text-white' : 'text-gray-900'
                                        }`}>{room.bedType}</p>
                                    </div>
                                    <div className="min-w-0">
                                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Total Units:</span>
                                        <p className={isDark ? 'text-white' : 'text-gray-900'}>{room.totalUnits}</p>
                                    </div>
                                    <div className="min-w-0">
                                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Available:</span>
                                        <p className={`font-bold ${
                                            isDark ? 'text-amber-400' : 'text-blue-600'
                                        }`}>{inventory[room.id] || 0}</p>
                                    </div>
                                </div>
                                <p className={`text-sm mb-3 line-clamp-2 ${
                                    isDark ? 'text-gray-300' : 'text-gray-600'
                                }`}>{room.description}</p>
                                <div className="flex gap-2 mb-3">
                                    <button
                                        onClick={() => handleUpdateInventory(room.id, -1)}
                                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xl font-bold transition-colors ${
                                            isDark ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                                        }`}
                                    >
                                        -
                                    </button>
                                    <button
                                        onClick={() => handleUpdateInventory(room.id, 1)}
                                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xl font-bold transition-colors ${
                                            isDark ? 'bg-amber-400 hover:bg-amber-500 text-slate-900' : 'bg-blue-500 hover:bg-blue-600 text-white'
                                        }`}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                            <div className="flex flex-row lg:flex-col gap-2 w-full lg:w-auto">
                                <button
                                    onClick={() => handleEditRoom(room)}
                                    className="flex-1 lg:flex-none px-3 py-2 bg-blue-500 text-white rounded text-sm hover:bg-blue-400 transition-colors"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDeleteRoom(room.id)}
                                    className="flex-1 lg:flex-none px-3 py-2 bg-red-500 text-white rounded text-sm hover:bg-red-400 transition-colors"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Room Modal */}
            {showRoomModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 md:p-4">
                    <div className={`rounded-2xl p-4 md:p-6 w-full max-w-2xl max-h-[95vh] md:max-h-[90vh] overflow-y-auto shadow-2xl ${
                        isDark ? 'bg-slate-800' : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 border border-blue-300/50 backdrop-blur-sm'
                    }`}>
                        <h3 className="text-xl font-bold text-white mb-4">
                            {editingRoom ? 'Edit Room' : 'Add New Room'}
                        </h3>
                        
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-300 text-sm mb-1">Room Name</label>
                                    <input
                                        type="text"
                                        value={roomForm.name}
                                        onChange={(e) => updateFormField('name', e.target.value)}
                                        className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                        placeholder="e.g., Luxury Suite"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-300 text-sm mb-1">Price (per night)</label>
                                    <input
                                        type="number"
                                        value={roomForm.price}
                                        onChange={(e) => updateFormField('price', e.target.value)}
                                        className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                        placeholder="299.99"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-gray-300 text-sm mb-1">Size</label>
                                    <input
                                        type="text"
                                        value={roomForm.size}
                                        onChange={(e) => updateFormField('size', e.target.value)}
                                        className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                        placeholder="45 m²"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-300 text-sm mb-1">Bed Type</label>
                                    <input
                                        type="text"
                                        value={roomForm.bedType}
                                        onChange={(e) => updateFormField('bedType', e.target.value)}
                                        className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                        placeholder="King Bed"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-300 text-sm mb-1">Total Units</label>
                                    <input
                                        type="number"
                                        value={roomForm.totalUnits}
                                        onChange={(e) => updateFormField('totalUnits', e.target.value)}
                                        className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                        placeholder="1"
                                        min="1"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-300 text-sm mb-1">Description</label>
                                <textarea
                                    value={roomForm.description}
                                    onChange={(e) => updateFormField('description', e.target.value)}
                                    className="w-full p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400 h-20"
                                    placeholder="Room description..."
                                />
                            </div>

                            <div>
                                <label className="block text-gray-300 text-sm mb-1">Images</label>
                                {roomForm.images.map((image, index) => (
                                    <div key={index} className="flex gap-2 mb-2">
                                        <input
                                            type="text"
                                            value={image}
                                            onChange={(e) => updateArrayField('images', index, e.target.value)}
                                            className="flex-1 p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                            placeholder="Image URL"
                                        />
                                        {roomForm.images.length > 1 && (
                                            <button
                                                onClick={() => removeArrayField('images', index)}
                                                className="px-2 py-1 bg-red-500 text-white rounded text-sm"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </div>
                                ))}
                                <button
                                    onClick={() => addArrayField('images')}
                                    className="text-amber-400 text-sm hover:text-amber-300"
                                >
                                    + Add Image
                                </button>
                            </div>

                            <div>
                                <label className="block text-gray-300 text-sm mb-1">Features</label>
                                {roomForm.features.map((feature, index) => (
                                    <div key={index} className="flex gap-2 mb-2">
                                        <input
                                            type="text"
                                            value={feature}
                                            onChange={(e) => updateArrayField('features', index, e.target.value)}
                                            className="flex-1 p-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-amber-400"
                                            placeholder="Feature name"
                                        />
                                        {roomForm.features.length > 1 && (
                                            <button
                                                onClick={() => removeArrayField('features', index)}
                                                className="px-2 py-1 bg-red-500 text-white rounded text-sm"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </div>
                                ))}
                                <button
                                    onClick={() => addArrayField('features')}
                                    className="text-amber-400 text-sm hover:text-amber-300"
                                >
                                    + Add Feature
                                </button>
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="available"
                                    checked={roomForm.available}
                                    onChange={(e) => updateFormField('available', e.target.checked)}
                                    className="w-4 h-4 text-amber-500 bg-slate-700 border-slate-600 rounded focus:ring-amber-400"
                                />
                                <label htmlFor="available" className="text-gray-300 text-sm">
                                    Room Available for Booking
                                </label>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={handleSaveRoom}
                                className={`px-4 py-2 rounded-xl font-semibold transition-all shadow-sm hover:shadow-lg ${
                                    isDark ? 'bg-amber-500 text-slate-900 hover:bg-amber-400' : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105'
                                }`}
                            >
                                {editingRoom ? 'Update Room' : 'Add Room'}
                            </button>
                            <button
                                onClick={() => setShowRoomModal(false)}
                                className={`px-4 py-2 rounded-xl transition-all shadow-sm hover:shadow-lg ${
                                    isDark ? 'bg-slate-600 text-white hover:bg-slate-500' : 'bg-gradient-to-r from-gray-400 to-gray-500 text-white hover:from-gray-500 hover:to-gray-600 transform hover:scale-105'
                                }`}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AdminPage
