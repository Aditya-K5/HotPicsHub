export function parseDescription(description: string) {
  if (!description) return { stats: {}, text: '' }
  const lines = description.split('\n')
  const stats: Record<string, string> = {}
  const textLines: string[] = []

  const statKeys = [
    'Height',
    'Weight',
    'Figure Measurements',
    'Figure measurements',
    'Body Measurements',
    'Body measurements',
    'Measurements',
    'Breast',
    'Ass',
    'Ethnicity',
    'Hair color',
    'Country of birth',
    'Tattoos',
    'Occupation',
    'Platform',
    'Age',
    'Known for',
  ]

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) continue

    let matched = false
    for (const key of statKeys) {
      if (line.toLowerCase().startsWith(key.toLowerCase() + ':')) {
        let val = line.substring(line.indexOf(':') + 1).trim()
        
        // Strip helper/hint text like "(breast-waist-hips)" if present
        val = val.replace(/\(breast-waist-hips\)/gi, '').trim()

        if (val) {
          let canonicalKey = key
          if (/^figure\s*measurements?$/i.test(key)) {
            canonicalKey = 'Figure Measurements'
          } else if (/^(body\s*measurements?|measurements?)$/i.test(key)) {
            canonicalKey = 'Body Measurements'
          }
          stats[canonicalKey] = val
        }
        matched = true
        break
      }
    }

    if (!matched) {
      if (/^(about|bio|biography|information):\s*/i.test(line)) {
        const cleaned = line.replace(/^(about|bio|biography|information):\s*/i, '').trim()
        if (cleaned) textLines.push(cleaned)
      } else {
        textLines.push(line)
      }
    }
  }

  return { stats, text: textLines.join('\n\n').trim() }
}
