// Room inventory management system

// Initial inventory for each room type
const INITIAL_INVENTORY = {
    0: 10,  // Standard Room - 10 units
    1: 8,   // Standard Twin Room - 8 units
    2: 6,   // Deluxe Room - 6 units
    3: 5,   // Deluxe Ocean View - 5 units
    4: 5,   // Deluxe Garden View - 5 units
    5: 4,   // Executive Suite - 4 units
    6: 4,   // Deluxe Suite - 4 units
    7: 2,   // Presidential Suite - 2 units
    8: 3,   // Honeymoon Suite - 3 units
    9: 2,   // Royal Presidential Villa - 2 units
    10: 1,  // Oceanfront Palace Villa - 1 unit
    11: 1   // Signature Penthouse Villa - 1 unit
}

// Initialize inventory in localStorage if not exists
export const initializeInventory = () => {
    const stored = localStorage.getItem('roomInventory')
    if (!stored) {
        localStorage.setItem('roomInventory', JSON.stringify(INITIAL_INVENTORY))
    }
}

// Get current inventory
export const getInventory = () => {
    initializeInventory()
    const stored = localStorage.getItem('roomInventory')
    return JSON.parse(stored)
}

// Get available units for a specific room
export const getAvailableUnits = (roomId) => {
    const inventory = getInventory()
    return inventory[roomId] || 0
}

// Check if room is available
export const isRoomAvailable = (roomId) => {
    return getAvailableUnits(roomId) > 0
}

// Book a room (decrement inventory)
export const bookRoom = (roomId) => {
    const inventory = getInventory()
    if (inventory[roomId] && inventory[roomId] > 0) {
        inventory[roomId] -= 1
        localStorage.setItem('roomInventory', JSON.stringify(inventory))
        return true
    }
    return false
}

// Cancel booking (increment inventory back)
export const cancelBooking = (roomId) => {
    const inventory = getInventory()
    const initial = INITIAL_INVENTORY[roomId]
    if (inventory[roomId] < initial) {
        inventory[roomId] += 1
        localStorage.setItem('roomInventory', JSON.stringify(inventory))
        return true
    }
    return false
}

// Reset inventory to initial state (for testing/admin)
export const resetInventory = () => {
    localStorage.setItem('roomInventory', JSON.stringify(INITIAL_INVENTORY))
}
