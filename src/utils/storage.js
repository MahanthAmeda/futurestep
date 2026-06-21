const PROFILE_KEY = 'futurestep_profile'
const GOAL_KEY = 'futurestep_career_goal'

export function saveProfile(profile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
  } catch (e) {
    console.error('Failed to save profile', e)
  }
}

export function getProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    console.error('Failed to read profile', e)
    return null
  }
}

export function saveCareerGoal(goal) {
  try {
    localStorage.setItem(GOAL_KEY, goal)
  } catch (e) {
    console.error('Failed to save goal', e)
  }
}

export function getCareerGoal() {
  try {
    return localStorage.getItem(GOAL_KEY)
  } catch (e) {
    console.error('Failed to read goal', e)
    return null
  }
}

const SKILLS_KEY = 'futurestep_skills'
const EXPERIENCE_KEY = 'futurestep_experience'

export function saveSkills(skills) {
  try {
    localStorage.setItem(SKILLS_KEY, JSON.stringify(skills))
  } catch (e) {
    console.error('Failed to save skills', e)
  }
}

export function getSkills() {
  try {
    const raw = localStorage.getItem(SKILLS_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    console.error('Failed to read skills', e)
    return null
  }
}

export function saveExperience(exp) {
  try {
    localStorage.setItem(EXPERIENCE_KEY, JSON.stringify(exp))
  } catch (e) {
    console.error('Failed to save experience', e)
  }
}

export function getExperience() {
  try {
    const raw = localStorage.getItem(EXPERIENCE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    console.error('Failed to read experience', e)
    return null
  }
}
