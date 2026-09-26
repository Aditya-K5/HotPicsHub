export function parseDescription(description: string) {
  if (!description) return { stats: {}, text: '' }
  const lines = description.split('\n')
  const stats: Record<string, string> = {}
  const textLines: string[] = []

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) continue

    const colonIdx = line.indexOf(':')
    if (colonIdx > 0 && colonIdx <= 30) {
      const candidateKey = line.substring(0, colonIdx).trim()
      let val = line.substring(colonIdx + 1).trim()

      // Exclude Date of Birth
      if (/^(date\s*of\s*birth|dob|birthday)$/i.test(candidateKey)) {
        continue
      }

      const isBioHeader = /^(about|bio|biography|description|info|information|summary|overview)$/i.test(candidateKey)
      const isValidKey = /^[A-Za-z\s_-]+$/.test(candidateKey)

      if (!isBioHeader && isValidKey && val) {
        // Strip helper/hint text like "(bust-waist-hips)", "(breast-waist-hips)", etc.
        val = val.replace(/\((?:breast|bust|waist|hips)[^)]*\)/gi, '').trim()

        if (val) {
          let canonicalKey = candidateKey
          if (/^figure\s*measurements?$/i.test(candidateKey)) {
            canonicalKey = 'Figure Measurements'
          } else if (/^(body\s*measurements?|measurements?)$/i.test(candidateKey)) {
            canonicalKey = 'Body Measurements'
          } else if (/^(hair\s*color|hair)$/i.test(candidateKey)) {
            canonicalKey = 'Hair Color'
          } else if (/^(eye\s*color|eyes)$/i.test(candidateKey)) {
            canonicalKey = 'Eye Color'
          } else if (/^(country\s*of\s*birth|birthplace|birth\s*place)$/i.test(candidateKey)) {
            canonicalKey = 'Country of Birth'
          } else if (/^known\s*for$/i.test(candidateKey)) {
            canonicalKey = 'Known For'
          } else {
            canonicalKey = candidateKey
              .split(/\s+/)
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
              .join(' ')
          }
          stats[canonicalKey] = val
          continue
        }
      }
    }

    if (/^(about|bio|biography|information):\s*/i.test(line)) {
      const cleaned = line.replace(/^(about|bio|biography|information):\s*/i, '').trim()
      if (cleaned) textLines.push(cleaned)
    } else {
      textLines.push(line)
    }
  }

  return { stats, text: textLines.join('\n\n').trim() }
}
