// User tracking utility for admin notifications
export const trackUserActivity = (activityType, userInfo = {}) => {
  const activity = {
    id: `ACT${Date.now()}`,
    type: activityType, // 'guest_entry', 'user_signup', 'user_login'
    timestamp: new Date().toISOString(),
    userInfo,
    sessionId: getSessionId()
  }
  
  const activities = JSON.parse(localStorage.getItem('userActivities') || '[]')
  activities.push(activity)
  localStorage.setItem('userActivities', JSON.stringify(activities))
  
  // Update counters
  updateActivityCounters(activityType)
}

const getSessionId = () => {
  let sessionId = sessionStorage.getItem('sessionId')
  if (!sessionId) {
    sessionId = `SES${Date.now()}`
    sessionStorage.setItem('sessionId', sessionId)
  }
  return sessionId
}

const updateActivityCounters = (type) => {
  const counters = JSON.parse(localStorage.getItem('activityCounters') || '{"guests": 0, "signups": 0, "logins": 0}')
  
  switch(type) {
    case 'guest_entry':
      counters.guests++
      break
    case 'user_signup':
      counters.signups++
      break
    case 'user_login':
      counters.logins++
      break
  }
  
  localStorage.setItem('activityCounters', JSON.stringify(counters))
}

export const getActivityCounters = () => {
  return JSON.parse(localStorage.getItem('activityCounters') || '{"guests": 0, "signups": 0, "logins": 0}')
}

export const getUserActivities = () => {
  return JSON.parse(localStorage.getItem('userActivities') || '[]')
}