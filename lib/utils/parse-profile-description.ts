export function getCanonicalStatKey(candidateKey: string): string {
  if (/^figure\s*measurements?$/i.test(candidateKey)) {
    return 'Figure Measurements'
  }
  if (/^(body\s*measurements?|measurements?)$/i.test(candidateKey)) {
    return 'Body Measurements'
  }
  if (/^(breast\s*size|bra\s*size)$/i.test(candidateKey)) {
    return 'Breast size'
  }
  if (/^(breast\s*type|boob\s*type)$/i.test(candidateKey)) {
    return 'Breast type'
  }
  if (/^(hair\s*color|hair)$/i.test(candidateKey)) {
    return 'Hair Color'
  }
  if (/^(eye\s*color|eyes)$/i.test(candidateKey)) {
    return 'Eye Color'
  }
  if (/^(country\s*of\s*birth|birthplace|birth\s*place)$/i.test(candidateKey)) {
    return 'Country of birth'
  }
  if (/^(date\s*of\s*birth|dob|birthday)$/i.test(candidateKey)) {
    return 'Birthday'
  }
  if (/^(aliases|aka|also\s*known\s*as)$/i.test(candidateKey)) {
    return 'Aliases'
  }
  if (/^(gender|sex)$/i.test(candidateKey)) {
    return 'Gender'
  }
  if (/^ethnicity$/i.test(candidateKey)) {
    return 'Ethnicity'
  }
  if (/^nationality$/i.test(candidateKey)) {
    return 'Nationality'
  }
  if (/^tattoos?$/i.test(candidateKey)) {
    return 'Tattoos'
  }
  if (/^piercings?$/i.test(candidateKey)) {
    return 'Piercings'
  }
  if (/^(links?|website|social)$/i.test(candidateKey)) {
    return 'Links'
  }
  if (/^known\s*for$/i.test(candidateKey)) {
    return 'Known For'
  }
  return candidateKey
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ')
}

export function parseDescription(description: string) {
  if (!description) return { stats: {}, text: '' }
  const rawLines = description.split('\n')
  const stats: Record<string, string> = {}
  const textLines: string[] = []

  let pendingKey: string | null = null

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i].trim()
    if (!line) {
      pendingKey = null
      continue
    }

    // Check if line contains "Key:" or "Key: Value"
    const colonIdx = line.indexOf(':')
    if (colonIdx > 0 && colonIdx <= 35) {
      const candidateKey = line.substring(0, colonIdx).trim()
      let val = line.substring(colonIdx + 1).trim()

      const isBioHeader = /^(about|bio|biography|description|info|information|summary|overview)$/i.test(candidateKey)
      const isValidKey = /^[A-Za-z\s_-]+$/.test(candidateKey)

      if (!isBioHeader && isValidKey) {
        if (val) {
          // Strip helper/hint text like "(bust-waist-hips)", "(breast-waist-hips)", etc.
          val = val.replace(/\((?:breast|bust|waist|hips)[^)]*\)/gi, '').trim()
          if (val) {
            const canonicalKey = getCanonicalStatKey(candidateKey)
            stats[canonicalKey] = val
            pendingKey = null
            continue
          }
        } else {
          // Value is on the next line(s)
          pendingKey = candidateKey
          continue
        }
      }
    }

    // If there is a pending key from previous line (e.g. "Aliases:\nDylann Vox...")
    if (pendingKey) {
      const canonicalKey = getCanonicalStatKey(pendingKey)
      if (canonicalKey === 'Links') {
        stats['Links'] = stats['Links'] ? `${stats['Links']}, ${line}` : line
      } else {
        stats[canonicalKey] = line
        pendingKey = null
      }
      continue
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
