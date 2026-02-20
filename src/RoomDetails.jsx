import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getAvailableUnits, isRoomAvailable, initializeInventory } from './roomInventory'
import { useTheme } from './context/ThemeContext'
import ThemeToggle from './components/ThemeToggle'
import BrandLogo from './components/BrandLogo'
import LiveChat from './components/LiveChat'

function RoomDetails() {
  const navigate = useNavigate()
  const { roomId } = useParams()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [availableUnits, setAvailableUnits] = useState(0)
  const [isAvailable, setIsAvailable] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { isDark, colors } = useTheme()

  useEffect(() => {
    window.scrollTo(0, 0)
    setIsVisible(true)

    // Function to update inventory
    const updateInventory = () => {
      initializeInventory()
      const units = getAvailableUnits(parseInt(roomId))
      const available = isRoomAvailable(parseInt(roomId))
      setAvailableUnits(units)
      setIsAvailable(available)
    }

    // Initial load
    updateInventory()

    // Update when window gains focus (user returns from booking page)
    window.addEventListener('focus', updateInventory)

    return () => {
      window.removeEventListener('focus', updateInventory)
    }
  }, [roomId])

  // Room data - same as RoomsPage but with multiple images for carousel
  const allRooms = [
    {
      id: 0,
      category: 'Standard',
      name: 'Standard Room',
      price: '$199/night',
      size: '250 sq ft',
      bedType: 'Queen Bed',
      images: [
        'https://media.istockphoto.com/id/2233709939/photo/a-southeast-asian-hotel-worker-meticulously-arranges-pillows-on-a-crisp-white-bed-in-a.jpg?s=612x612&w=0&k=20&c=iqimH0d531x6MrtVbrHP9szRVoa4FHQ7-GLn6vpxOmg=',
        'https://media.istockphoto.com/id/2247400472/photo/modern-accessible-bathroom-with-safety-features.jpg?s=612x612&w=0&k=20&c=dt1rPL8sBmngWUrc_SEbjMFMSCA1icHKyJM0gvTOCuw=',
        'https://media.istockphoto.com/id/2153198500/photo/minimalist-bathroom-vanity-with-wooden-countertop.jpg?s=612x612&w=0&k=20&c=T2oveXj_6y5Vu_o7w-dG8ZXiEN475Gzhqsk_mMVjSS4='
      ],
      features: ['Free WiFi', 'Air Conditioning', 'Flat-screen TV', 'Private Bathroom', 'Work Desk', 'Daily Housekeeping', 'Phone & Fax'],
      description: 'Comfortable and affordable accommodation perfect for business travelers and leisure guests. Our Standard Room features a cozy queen bed, modern furnishings, and all essential amenities to ensure a pleasant stay.'
    },
    {
      id: 1,
      category: 'Standard',
      name: 'Standard Twin Room',
      price: '$219/night',
      size: '280 sq ft',
      bedType: '2 Twin Beds',
      images: [
        'https://media.istockphoto.com/id/1064469726/photo/modern-hotel-room-with-twin-beds-interior.jpg?s=612x612&w=0&k=20&c=MqWycbUZzOlXTzykdz3JvJmz9p5G6X9_zoaLSQr_XgA=',
        'https://images.unsplash.com/photo-1648383228240-6ed939727ad6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90ZWwlMjBzdGFuZGFyZCUyMHR3aW4lMjByb29tJTIwaW5uZXJ8ZW58MHwwfDB8fHww',
        'https://images.unsplash.com/photo-1601003243101-806fe77dd4b4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvdGVsJTIwc3RhbmRhcmQlMjB0d2luJTIwcm9vbSUyMGlubmVyfGVufDB8MHwwfHx8MA%3D%3D'
      ],
      features: ['Free WiFi', 'Air Conditioning', 'Flat-screen TV', 'Private Bathroom', 'Reading Area', 'Work Desk', 'Sofa'],
      description: 'Ideal for friends or colleagues traveling together with separate sleeping areas. Each twin bed comes with premium bedding, and the room offers ample space for comfortable accommodation.'
    },
    {
      id: 2,
      category: 'Deluxe',
      name: 'Deluxe Room',
      price: '$399/night',
      size: '350 sq ft',
      bedType: 'King Bed',
      images: [
        'https://media.istockphoto.com/id/2191257218/photo/a-modern-bedroom-with-a-stylish-bed-warm-tones-wooden-accents-and-soft-textiles-creating-a.jpg?s=612x612&w=0&k=20&c=Vc5kODpErBE34-eS1z_WQP2JnMeEdrfKNGI0Xbo9jZ0=',
        'https://plus.unsplash.com/premium_photo-1727423647661-522ff9bb3508?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG90ZWwlMjBEZWx1eGUlMjBSb29tJTIwaW5uZXJ8ZW58MHwwfDB8fHww',
        'https://media.istockphoto.com/id/2217330153/photo/breakfast-tray-on-bed-with-elegant-setup-in-hotel-room.webp?a=1&b=1&s=612x612&w=0&k=20&c=W-p6Is80wgHH9TY9mps9F5AHoUrQS_ZN22SOBLmgM-8='
      ],
      features: ['Premium Bedding', 'City View', 'Rain Shower', 'Minibar', 'Premium Toiletries', 'Work Area', 'Bathrobe & Slippers', 'LCD TV'],
      description: 'Spacious rooms with premium amenities and stunning city views for a luxurious stay. The Deluxe Room features elegant furnishings, a modern bathroom with rain shower, and a comfortable work area.'
    },
    {
      id: 3,
      category: 'Deluxe',
      name: 'Deluxe Ocean View',
      price: '$449/night',
      size: '380 sq ft',
      bedType: 'King Bed',
      images: [
        'https://media.istockphoto.com/id/2193816462/photo/bed-on-wooden-floor-of-bright-bedroom.jpg?s=612x612&w=0&k=20&c=eXABBoYprerEHUkTVjr11EYLThrS2CzRSrsWK0C-4wE=',
        'https://media.istockphoto.com/id/1478025832/photo/luxury-and-beautiful-villa-outdoor-relaxation-lounge-on-terrace-design-with-wicker-beach.webp?a=1&b=1&s=612x612&w=0&k=20&c=nIaGSXXkIJEI-mBN4swYoyZcDuII9sZ26ItVdZxceis=',
        'https://media.istockphoto.com/id/1269507255/photo/woman-on-terrace.webp?a=1&b=1&s=612x612&w=0&k=20&c=izSYpa0YKMk7fA7fJG2Jqdr6VVEc7rRErBPAufbOVIA='
      ],
      features: ['Ocean View', 'Balcony', 'Premium Bedding', 'Spa Bath', 'Minibar', 'Beach Access', 'Sunbathing Area', 'Binoculars'],
      description: 'Breathtaking ocean views with direct beach access and premium spa amenities. Wake up to stunning ocean vistas from your private balcony and enjoy direct access to our pristine beach.'
    },
    {
      id: 4,
      category: 'Deluxe',
      name: 'Deluxe Garden View',
      price: '$379/night',
      size: '360 sq ft',
      bedType: 'King Bed',
      images: [
        'https://media.istockphoto.com/id/1066863894/photo/minimal-sofa-located-at-the-window-with-garden-view-3d-render.jpg?s=612x612&w=0&k=20&c=KzlT5nhfcrQXjzTloMXmLCaifTAZv2gAE9izoCkr5C4=',
        'https://images.unsplash.com/photo-1563824112031-20362a1fbecf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG90ZWwlMjBEZWx1eGUlMjBHYXJkZW4lMjBWaWV3fGVufDB8MHwwfHx8MA%3D%3D',
        'https://media.istockphoto.com/id/2162680176/photo/elegant-woman-on-the-balcony-at-sunset-looking-at-palm-trees-on-tourist-resort.webp?a=1&b=1&s=612x612&w=0&k=20&c=eEeutC_B0wKFXgYNlY3kBzAgGk3v3_hjWFb8EB04AHg='
      ],
      features: ['Garden View', 'Balcony', 'Premium Bedding', 'Marble Bath', 'Minibar', 'Lounge Area', 'Nature Sounds', 'Peaceful Ambiance'],
      description: 'Serene garden views with lush tropical surroundings and premium facilities. Enjoy the tranquility of nature from your room while experiencing luxury at its finest.'
    },
    {
      id: 5,
      category: 'Suite',
      name: 'Executive Suite',
      price: '$599/night',
      size: '550 sq ft',
      bedType: 'King Bed + Sofa',
      images: [
        'https://media.istockphoto.com/id/2206946553/photo/hotel-manager-in-the-room.jpg?s=612x612&w=0&k=20&c=pfD13PIk46D_7MdBJm7fanvrGS0s8mVir7e8LPEpgts=',
        'https://images.unsplash.com/photo-1758448511255-ac2a24a135d7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90ZWwlMjBFeGVjdXRpdmUlMjBTdWl0ZSUyMHZpZXd8ZW58MHwwfDB8fHww',
        'https://images.unsplash.com/photo-1669428737975-e79022c3c76f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90ZWwlMjBFeGVjdXRpdmUlMjBTdWl0ZSUyMHZpZXd8ZW58MHwwfDB8fHww'
      ],
      features: ['Living Area', 'Separate Bedroom', 'Work Station', 'Premium Toiletries', 'Robes & Slippers', 'Nespresso Machine', 'Sofa Bed', 'Executive Perks'],
      description: 'Elegant suite with separate living and sleeping areas, perfect for extended stays. The Executive Suite features a fully equipped work station and premium amenities designed for the discerning traveler.'
    },
    {
      id: 6,
      category: 'Suite',
      name: 'Deluxe Suite',
      price: '$699/night',
      size: '600 sq ft',
      bedType: 'King Bed + Sofa Bed',
      images: [
        'https://media.istockphoto.com/id/2213411469/photo/photorealistic-3d-render-of-a-premium-hotel-bedroom.jpg?s=612x612&w=0&k=20&c=0orkasa78xjFbY-qiltD58oT6yqhCCeM632clCdpSDo=',
        'https://media.istockphoto.com/id/507832073/photo/woman-using-cell-phone-in-modern-living-room.webp?a=1&b=1&s=612x612&w=0&k=20&c=hvobCguYHqu90vzzXdka1G0AeN0HTGR1RKYGoWT0-zY=',
        'https://media.istockphoto.com/id/1765363686/photo/veranda-decorated-with-deck-chairs-and-umbrella-with-an-ocean-view.webp?a=1&b=1&s=612x612&w=0&k=20&c=9fHYE8uDOXc7rcN5TiS4nkce8xn4OwW3a7UuREf4iq8='
      ],
      features: ['Living Area', 'Separate Bedroom', 'City View', 'Jacuzzi Tub', 'Rain Shower', 'Executive Lounge Access', 'Premium Bar', 'Spa Amenities'],
      description: 'Luxurious suite with modern design and high-end amenities for ultimate comfort. Features a spacious living area with city views, marble bathroom with Jacuzzi tub, and exclusive executive lounge access.'
    },
    {
      id: 7,
      category: 'Suite',
      name: 'Presidential Suite',
      price: '$899/night',
      size: '800 sq ft',
      bedType: 'King Bed + Sofa Bed',
      images: [
        'https://media.istockphoto.com/id/471842800/photo/classic-living-room-interior.jpg?s=612x612&w=0&k=20&c=S997CnIISM4-ejN3vSngx4ZIwxD-GvdV41-8qd_8fPE=',
        'https://images.unsplash.com/photo-1725623831897-fb009acfe742?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90ZWwlMjBQcmVzaWRlbnRpYWwlMjBTdWl0ZSUyMHZpZXd8ZW58MHwwfDB8fHww',
        'https://images.unsplash.com/photo-1664780476492-fbb9fd277ce8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWwlMjBQcmVzaWRlbnRpYWwlMjBTdWl0ZSUyMHZpZXd8ZW58MHwwfDB8fHww'
      ],
      features: ['Panoramic View', 'Living Room', 'Chef Kitchen', 'Marble Bathroom', 'Jacuzzi', 'Personal Concierge', 'Private Dining', 'Entertainment System'],
      description: 'Our most luxurious accommodation with panoramic views and premium service. The Presidential Suite offers unparalleled luxury with a full kitchen, dedicated concierge service, and access to all premium facilities.'
    },
    {
      id: 8,
      category: 'Suite',
      name: 'Honeymoon Suite',
      price: '$799/night',
      size: '700 sq ft',
      bedType: 'King Bed',
      images: [
        'https://media.istockphoto.com/id/157316138/photo/beautiful-romantic-honeymoon-hotel-suite-empty-copy-space.jpg?s=612x612&w=0&k=20&c=W-8Kh1flB8J-6DjlRg525k-L0briklgZNs62tzRFX6k=',
        'https://images.unsplash.com/photo-1675494051271-f4a99814de27?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90ZWwlMjBIb25leW1vb24lMjBTdWl0ZSUyMHZpZXd8ZW58MHwwfDB8fHww',
        'https://images.unsplash.com/photo-1675494051231-8b210c6069d2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aG90ZWwlMjBIb25leW1vb24lMjBTdWl0ZSUyMHZpZXd8ZW58MHwwfDB8fHww'
      ],
      features: ['Romantic Setup', 'Private Balcony', 'Jacuzzi for Two', 'Champagne Service', 'Rose Petals', 'Spa Bath', 'Couples Spa Package', 'Romantic Dining'],
      description: 'Perfect romantic retreat with special touches for couples celebrating special moments. The Honeymoon Suite features romantic ambiance, champagne service, and exclusive spa packages designed for couples.'
    },
    {
      id: 9,
      category: 'Villa',
      name: 'Royal Presidential Villa',
      price: '$1,299/night',
      size: '1,200 sq ft',
      bedType: 'Master King Bed + 2 Guest Beds',
      images: [
        'https://media.istockphoto.com/id/512218476/photo/interior-of-a-luxury-hotel-room.jpg?s=612x612&w=0&k=20&c=AA8x6xl15kR_KlJ1i9wdKpNNDzYUdM7AdLFMI5CPxko=',
        'https://media.istockphoto.com/id/1369030854/photo/3d-render-of-luxury-hotel-lobby-and-reception.webp?a=1&b=1&s=612x612&w=0&k=20&c=g44Zho2y1Yfpx0K9KCGPCrFm4xiEG9VIFb79Cktnjug=',
        'https://media.istockphoto.com/id/154891054/photo/luxury-hotel-lobby-with-columns.webp?a=1&b=1&s=612x612&w=0&k=20&c=YTmfO2oze1kpoaCuDgaSPazNez8OJ0bNJaJQajolpC8='
      ],
      features: ['Private Pool', 'Infinity Terrace', 'Chef Kitchen', 'Marble Spa', 'Concierge Service', 'Ocean View', 'Entertainment Area', 'Valet Service'],
      description: 'Ultimate luxury villa with private pool, infinity terrace, and dedicated concierge service. This villa is perfect for VIPs and those seeking the ultimate luxury experience with exclusive amenities and personalized service.'
    },
    {
      id: 10,
      category: 'Villa',
      name: 'Oceanfront Palace Villa',
      price: '$1,399/night',
      size: '1,400 sq ft',
      bedType: 'Master King Bed + 2 Guest Suites',
      images: [
        'https://media.istockphoto.com/id/921314896/photo/renovated-promenade-on-the-sea-shore-in-campeche-mexico.jpg?s=612x612&w=0&k=20&c=4zKo7tN2A683RAfvy1rqX1m7CX_XK1Xcuz4ZXwXBu04=',
        'https://media.istockphoto.com/id/146765403/photo/a-luxurious-florida-beach-hotel-during-sunrise.webp?a=1&b=1&s=612x612&w=0&k=20&c=dQ7RaR3U9eevzCS08Hs45oToRAtrJT4wI69QZ06L0W0=',
        'https://images.unsplash.com/photo-1757839947790-9e5e59b6aea5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWwlMjAlMjBPY2VhbmZyb250JTIwUGFsYWNlJTIwdmlld3xlbnwwfDB8MHx8fDA%3D'
      ],
      features: ['Direct Beach Access', 'Private Pool & Spa', 'Full Kitchen', 'Sunset Terrace', 'Wine Cellar', 'Personal Chef', 'Beach Butler', 'Water Sports'],
      description: 'Exclusive beachfront villa with private pool, full kitchen, and exclusive personal chef service. Perfect for families or large groups seeking the ultimate beach vacation with direct oceanfront access and personalized service.'
    },
    {
      id: 11,
      category: 'Villa',
      name: 'Signature Penthouse Villa',
      price: '$1,499/night',
      size: '1,500 sq ft',
      bedType: 'Master Bed + 2 Suites + Guest Room',
      images: [
        'https://media.istockphoto.com/id/652440100/photo/modern-style-of-living-room-with-bed-and-sea-view.jpg?s=612x612&w=0&k=20&c=U8Gl-ffUKmIGD6AYktSkoyY66Xnpc4QT_tKptY03qo8=',
        'https://media.istockphoto.com/id/807247670/photo/portrait-of-young-beautiful-asian-woman-enjoying-the-view-of-the-city-from-the-balcony.webp?a=1&b=1&s=612x612&w=0&k=20&c=c9M6RWjjC8J_YRGMPoZSthsuXLKDhstebfL2xyrt58I=',
        'https://media.istockphoto.com/id/2156753630/photo/interior-of-luxury-hallway-in-chic-classic-house.webp?a=1&b=1&s=612x612&w=0&k=20&c=aRx8kdxgiVGJ0y4BYMH7UAO_AIO7omG1Gs026SX-hAA='
      ],
      features: ['Rooftop Pool', 'Full Entertainment', 'Panoramic Views', 'Private Elevator', 'Spa & Sauna', 'Premium Concierge', 'Home Theater', 'Wine Tasting Room'],
      description: 'Signature penthouse with rooftop pool, full entertainment suite, and premium amenities throughout. The ultimate in luxury with rooftop pool, home theater, wine cellar, and 360-degree panoramic views.'
    }
  ]

  const room = allRooms.find(r => r.id === parseInt(roomId)) || allRooms[0]
  const images = room?.images || [room?.image].filter(Boolean) || []

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <>
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300" style={{ 
        backgroundColor: isDark ? `${colors.bg.primary}e6` : `${colors.bg.secondary}f2`, 
        borderColor: isDark ? `${colors.primary}20` : `${colors.primary}30`
      }}>
        <div className="max-w-6xl mx-auto px-4 py-4 sm:py-6">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div
              onClick={() => navigate('/')}
              className="hover:opacity-80 transition-opacity duration-300 cursor-pointer"
            >
              <BrandLogo size="default" />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex gap-8 items-center" style={{ color: colors.text.primary }}>
              <button onClick={() => navigate('/home')} className="transition-colors duration-300 font-semibold" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>
                Home
              </button>
              <button onClick={() => navigate('/rooms')} className="transition-colors duration-300 font-semibold" style={{ color: colors.primary }}>
                Rooms
              </button>
              <button onClick={() => navigate('/about')} className="transition-colors duration-300 font-semibold" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>
                About
              </button>
              <button onClick={() => navigate('/blog')} className="transition-colors duration-300 font-semibold" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>
                Blog
              </button>
              <button onClick={() => navigate('/contact')} className="transition-colors duration-300 font-semibold" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>
                Contact
              </button>
              <button onClick={() => navigate('/admin')} className="transition-colors duration-300 font-semibold" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>
                Admin
              </button>
              <ThemeToggle />
              <button
                onClick={() => {
                  const savedScroll = sessionStorage.getItem('roomsPageScrollY')
                  navigate('/rooms')
                  if (savedScroll) {
                    setTimeout(() => window.scrollTo(0, parseInt(savedScroll)), 0)
                  }
                }}
                className="px-6 py-2 rounded-lg font-bold hover:shadow-lg transition-all duration-300 hover:scale-105"
                style={{ background: `linear-gradient(to right, ${colors.primary}, ${colors.secondary})`, color: isDark ? '#1A1A1A' : '#FFFFFF' }}
              >
                Back to Rooms
              </button>
            </nav>

            {/* Mobile: Back Button + Menu Button */}
            <div className="lg:hidden flex items-center gap-3">
              <ThemeToggle />
              <button
                onClick={() => {
                  const savedScroll = sessionStorage.getItem('roomsPageScrollY')
                  navigate('/rooms')
                  if (savedScroll) {
                    setTimeout(() => window.scrollTo(0, parseInt(savedScroll)), 0)
                  }
                }}
                className="px-4 py-2 rounded-lg font-bold text-sm hover:shadow-lg transition-all duration-300"
                style={{ background: `linear-gradient(to right, ${colors.primary}, ${colors.secondary})`, color: isDark ? '#1A1A1A' : '#FFFFFF' }}
              >
                Back
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg transition-colors"
                style={{ color: colors.accent.primary }}
                onMouseEnter={(e) => e.target.style.backgroundColor = `${colors.accent.primary}10`}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <nav className="lg:hidden mt-4 pb-4 flex flex-col gap-4 border-t pt-4" style={{ borderColor: `${colors.accent.primary}20` }}>
              <button
                onClick={() => {
                  navigate('/home')
                  setIsMobileMenuOpen(false)
                }}
                className="transition-colors duration-300 font-semibold text-center"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => e.target.style.color = colors.accent.primary}
                onMouseLeave={(e) => e.target.style.color = colors.text.primary}
              >
                Home
              </button>
              <button
                onClick={() => {
                  navigate('/rooms')
                  setIsMobileMenuOpen(false)
                }}
                className="transition-colors duration-300 font-semibold text-center"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => e.target.style.color = colors.accent.primary}
                onMouseLeave={(e) => e.target.style.color = colors.text.primary}
              >
                Rooms
              </button>
              <button
                onClick={() => {
                  navigate('/about')
                  setIsMobileMenuOpen(false)
                }}
                className="transition-colors duration-300 font-semibold text-center"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => e.target.style.color = colors.accent.primary}
                onMouseLeave={(e) => e.target.style.color = colors.text.primary}
              >
                About
              </button>
              <button
                onClick={() => {
                  navigate('/blog')
                  setIsMobileMenuOpen(false)
                }}
                className="transition-colors duration-300 font-semibold text-center"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => e.target.style.color = colors.accent.primary}
                onMouseLeave={(e) => e.target.style.color = colors.text.primary}
              >
                Blog
              </button>
              <button
                onClick={() => {
                  navigate('/contact')
                  setIsMobileMenuOpen(false)
                }}
                className="transition-colors duration-300 font-semibold text-center"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => e.target.style.color = colors.accent.primary}
                onMouseLeave={(e) => e.target.style.color = colors.text.primary}
              >
                Contact
              </button>
              <button
                onClick={() => {
                  navigate('/admin')
                  setIsMobileMenuOpen(false)
                }}
                className="transition-colors duration-300 font-semibold text-center"
                style={{ color: colors.accent.primary }}
                onMouseEnter={(e) => e.target.style.color = `${colors.accent.primary}cc`}
                onMouseLeave={(e) => e.target.style.color = colors.accent.primary}
              >
                Admin Dashboard
              </button>
            </nav>
          )}
        </div>
      </header>

      <div className="min-h-screen transition-colors duration-300 pt-24" style={{ backgroundColor: colors.bg.primary }}>
        {/* Animated Background */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 20% 50%, ${colors.primary}15, transparent 50%)` }}></div>
          <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 80% 80%, ${colors.secondary}15, transparent 50%)` }}></div>
        </div>

        {/* Animated Background Blobs */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob-slow top-20 left-10" style={{ backgroundColor: colors.accent.primary }}></div>
          <div className="absolute w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob-slow right-10 bottom-20" style={{ backgroundColor: colors.accent.secondary, animationDelay: '3s' }}></div>
        </div>

        {/* Room Details Content */}
        <section className="relative z-10 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Image Carousel */}
          <div className={`mb-12 ${isVisible ? 'opacity-100 translate-y-2' : 'opacity-0 translate-y-10'} w-full md:w-[40%] mx-auto`} style={{ transition: 'opacity 1s, transform 1s' }}>
            <div className="relative rounded-2xl overflow-hidden mb-4 bg-black-100">
              <img
                src={images[currentImageIndex]}
                alt={`${room?.name || 'Room'} - Image ${currentImageIndex + 1}`}
                className="w-full h-auto object-contain"
                style={{
                  imageRendering: '-webkit-optimize-contrast',
                  msInterpolationMode: 'bicubic',
                  transform: 'translateZ(0)',
                  WebkitFontSmoothing: 'antialiased'
                }}
              />
              <div className="absolute inset-0 bg-black/5"></div>

              {/* Navigation Buttons */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-amber-400 hover:bg-amber-500 text-slate-900 p-3 rounded-full transition-all duration-300 hover:scale-110"
                  >
                    ❮
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-amber-400 hover:bg-amber-500 text-slate-900 p-3 rounded-full transition-all duration-300 hover:scale-110"
                  >
                    ❯
                  </button>
                </>
              )}

              {/* Image Counter */}
              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold">
                {currentImageIndex + 1} / {images.length}
              </div>
            </div>

            {/* Image Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${currentImageIndex === idx ? 'border-amber-400 scale-105' : 'border-amber-400/30 hover:border-amber-400/50'
                      }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Room Info Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Left Column - Details */}
            <div className="lg:col-span-2">
              <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                {/* Header */}
                <div className="mb-8">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 mb-4">
                    <span className="bg-amber-400 text-slate-900 px-4 py-2 rounded-full font-bold text-xs sm:text-sm">
                      {room?.category || 'Unknown'}
                    </span>
                    <span className="text-amber-400 text-lg sm:text-2xl font-bold">{room?.price || 'N/A'}</span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">{room?.name || 'Room Not Found'}</h1>
                  <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"></div>
                </div>

                {/* Room Specs */}
                <div className="grid grid-cols-2 gap-4 mb-8 p-6 bg-slate-800/50 rounded-xl border border-amber-400/20">
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Room Size</p>
                    <p className="text-white text-xl font-bold">{room?.size || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Bed Configuration</p>
                    <p className="text-white text-xl font-bold">{room?.bedType || 'N/A'}</p>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">About This Room</h2>
                  <p className="text-gray-300 text-lg leading-relaxed">{room?.description || 'No description available.'}</p>
                </div>

                {/* Amenities */}
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Amenities & Features</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {(room?.features || []).map((feature, idx) => (
                      <div
                        key={idx}
                        className={`p-4 rounded-lg bg-slate-800/50 border border-amber-400/20 hover:border-amber-400/50 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                          }`}
                        style={{
                          transitionDelay: `${idx * 50}ms`
                        }}
                      >
                        <p className="text-amber-300 font-semibold text-center">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Booking */}
            <div>
              <div className={`lg:sticky lg:top-32 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-amber-400/20 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">Ready to Book?</h3>

                {/* Price Summary */}
                <div className="mb-6 p-4 bg-amber-400/10 rounded-lg border border-amber-400/30">
                  <p className="text-gray-400 text-sm mb-2">Price per Night</p>
                  <p className="text-3xl font-black bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">
                    {room?.price || 'N/A'}
                  </p>
                </div>

                {/* Booking Info */}
                <div className="space-y-4 mb-6">
                  <div className="p-3 bg-slate-700/50 rounded-lg">
                    <p className="text-xs text-gray-400 mb-1">Check-in</p>
                    <p className="text-white font-semibold">Flexible</p>
                  </div>
                  <div className="p-3 bg-slate-700/50 rounded-lg">
                    <p className="text-xs text-gray-400 mb-1">Check-out</p>
                    <p className="text-white font-semibold">Flexible</p>
                  </div>
                  <div className="p-3 bg-slate-700/50 rounded-lg">
                    <p className="text-xs text-gray-400 mb-1">Cancellation</p>
                    <p className="text-white font-semibold">Free until 48 hours</p>
                  </div>
                </div>

                {/* Booking Button */}
                <button
                  onClick={() => isAvailable && navigate(`/booking?room=${room.id}`)}
                  disabled={!isAvailable}
                  className={`w-full py-4 font-black rounded-xl text-lg transition-all duration-300 mb-3 ${isAvailable
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 hover:shadow-2xl hover:shadow-amber-500/50 hover:scale-105 cursor-pointer'
                    : 'bg-gray-600 text-gray-400 cursor-not-allowed opacity-50'
                    }`}
                >
                  {isAvailable ? 'Book Now' : 'Fully Booked'}
                </button>

                {/* Availability Status */}
                <div className={`w-full py-3 rounded-lg text-center font-bold transition-all duration-300 ${isAvailable
                  ? availableUnits <= 3
                    ? 'bg-orange-500/20 border-2 border-orange-400 text-orange-300'
                    : 'bg-green-500/20 border-2 border-green-400 text-green-300'
                  : 'bg-red-500/20 border-2 border-red-400 text-red-300'
                  }`}>
                  {isAvailable
                    ? `${availableUnits} ${availableUnits === 1 ? 'Room' : 'Rooms'} Left`
                    : '❌ Room Not Available'}
                </div>

                {/* Info Text */}
                <p className="text-xs text-gray-400 text-center mt-4">
                  No payment required to reserve your room
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Rooms */}
      <section className="relative z-10 py-20 px-4 border-t border-amber-400/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-white mb-12 text-center">Other Available Rooms</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {allRooms
              .filter((otherRoom) => otherRoom.id !== room.id) // Exclude current room
              .sort(() => 0.5 - Math.random()) // Randomize order
              .slice(0, 3) // Get first 3 different rooms
              .map((otherRoom, idx) => (
                <button
                  key={idx}
                  onClick={() => navigate(`/room/${otherRoom.id}`)}
                  className="group relative rounded-xl overflow-hidden border border-amber-400/20 hover:border-amber-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/20 text-left transform hover:scale-105 hover:-translate-y-2"
                >
                  <div className="h-40 overflow-hidden">
                    <img
                      src={otherRoom?.images?.[0] || ''}
                      alt={otherRoom?.name || 'Room'}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
                  </div>
                  <div className="p-4 bg-slate-800/80 backdrop-blur-sm">
                    <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">{otherRoom?.name || 'Unknown Room'}</h3>
                    <p className="text-amber-400 font-bold">{otherRoom?.price || 'N/A'}</p>
                  </div>
                </button>
              ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-amber-400/10 py-12 px-4 bg-slate-950/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-center md:text-left">
              &copy; 2025 AKINAVIC Hotel. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <button onClick={() => navigate('/privacy')} className="text-gray-500 hover:text-amber-400 transition-colors">
                Privacy Policy
              </button>
              <button onClick={() => navigate('/terms')} className="text-gray-500 hover:text-amber-400 transition-colors">
                Terms & Conditions
              </button>
              <span className="text-green-500 flex items-center gap-1">
                🔒 SSL Secured
              </span>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob-slow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(50px, -60px) scale(1.1); }
          66% { transform: translate(-40px, 30px) scale(0.9); }
        }

        .animate-blob-slow {
          animation: blob-slow 8s ease-in-out infinite;
        }
      `}</style>
      
      <LiveChat />
      </div>
    </>
  )
}

export default RoomDetails
