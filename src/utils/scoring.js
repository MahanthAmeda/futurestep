const LEVEL_SCORE = {
  'Not Started': 0,
  Beginner: 25,
  Intermediate: 50,
  Confident: 100,
}

const ROLE_REQUIREMENTS = {
  'Software Engineer': ['Java', 'Python', 'DSA', 'DBMS', 'Operating Systems', 'SQL'],
  'AI Engineer': ['Python', 'DSA', 'SQL', 'Machine Learning'],
  'Full Stack Developer': ['React', 'Node.js', 'SQL', 'JavaScript'],
}

export function scoreForLevel(level) {
  return LEVEL_SCORE[level] ?? 0
}

export function computeReadiness(role, skills = {}) {
  const req = ROLE_REQUIREMENTS[role] || []
  if (req.length === 0) return { score: 0, details: {} }

  const details = {}
  let total = 0
  req.forEach((skill) => {
    const lvl = skills[skill] || 'Not Started'
    const s = scoreForLevel(lvl)
    details[skill] = { level: lvl, score: s }
    total += s
  })

  const score = Math.round(total / req.length)

  return { score, details }
}

export function readinessBadge(score) {
  if (score <= 40) return 'Beginner'
  if (score <= 70) return 'Developing'
  if (score <= 90) return 'Placement Ready'
  return 'Excellent'
}

export function topSkills(skills = {}, count = 3) {
  const list = Object.entries(skills).map(([k, v]) => ({ skill: k, level: v, score: scoreForLevel(v) }))
  list.sort((a, b) => b.score - a.score)
  return list.slice(0, count)
}

export function missingSkillsForRole(role, skills = {}) {
  const req = ROLE_REQUIREMENTS[role] || []
  // consider missing or weak when score < 50 (Intermediate)
  return req.filter((s) => scoreForLevel(skills[s] || 'Not Started') < 50)
}
