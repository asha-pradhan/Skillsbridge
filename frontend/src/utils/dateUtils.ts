// Get today's date in YYYY-MM-DD format
export const getTodayDate = (): string => {
  const today = new Date()

  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

// Format a date consistently across the website
export const formatDate = (date: string): string => {
  if (!date) return ''

  const parsedDate = new Date(date)

  if (isNaN(parsedDate.getTime())) return date

  return parsedDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}