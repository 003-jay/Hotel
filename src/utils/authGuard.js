// Authentication guard utility
export const requireAuth = (navigate, action = 'perform this action') => {
  const isLoggedIn = localStorage.getItem('isUserLoggedIn') === 'true'
  const userType = localStorage.getItem('userType')
  
  if (!isLoggedIn && userType !== 'guest') {
    alert(`Please sign in to ${action}`)
    navigate('/login')
    return false
  }
  return true
}

export const requireLogin = (navigate, action = 'perform this action') => {
  const isLoggedIn = localStorage.getItem('isUserLoggedIn') === 'true'
  
  if (!isLoggedIn) {
    alert(`Please sign in to ${action}`)
    navigate('/login')
    return false
  }
  return true
}

export const isUserLoggedIn = () => {
  return localStorage.getItem('isUserLoggedIn') === 'true'
}

export const isGuest = () => {
  return localStorage.getItem('userType') === 'guest'
}