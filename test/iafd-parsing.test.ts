import assert from 'node:assert'
import {
  formatIsoBirthday,
  formatHeightString,
  formatWeightString,
  resolveCountryOfBirth,
  resolveEthnicity,
  formatIafdDescription,
} from '../lib/services/iafd-service'
import { parseDescription } from '../lib/utils/parse-profile-description'

async function runTests() {
  console.log('🧪 Running IAFD Service & Parser Tests...\n')

  // 1. Birthday parsing
  assert.strictEqual(formatIsoBirthday('January 9, 2000'), '2000-01-09')
  assert.strictEqual(formatIsoBirthday('March 4, 1985'), '1985-03-04')
  assert.strictEqual(formatIsoBirthday('Dec 25, 1999'), '1999-12-25')
  console.log('✅ formatIsoBirthday passed')

  // 2. Height parsing
  assert.strictEqual(formatHeightString('5 feet, 2 inches (157 cm)'), '157 cm (5 feet 2 inches)')
  assert.strictEqual(formatHeightString('158 cm'), '158 cm (5 feet 2 inches)')
  assert.strictEqual(formatHeightString("5'7\""), '170 cm (5 feet 7 inches)')
  console.log('✅ formatHeightString passed')

  // 3. Weight parsing
  assert.strictEqual(formatWeightString('112 lbs (51 kg)'), '51 kg (112 lbs)')
  assert.strictEqual(formatWeightString('51 kg'), '51 kg (112 lbs)')
  assert.strictEqual(formatWeightString('112 lbs'), '51 kg (112 lbs)')
  console.log('✅ formatWeightString passed')

  // 4. Country of birth resolution
  assert.strictEqual(resolveCountryOfBirth('Miami, FL'), 'United States')
  assert.strictEqual(resolveCountryOfBirth('Los Angeles, California'), 'United States')
  assert.strictEqual(resolveCountryOfBirth('Sydney, Australia'), 'Australia')
  assert.strictEqual(resolveCountryOfBirth('Prague, Czech Republic'), 'Czech Republic')
  console.log('✅ resolveCountryOfBirth passed')

  // 5. Ethnicity resolution
  assert.strictEqual(resolveEthnicity('Caucasian'), 'White')
  assert.strictEqual(resolveEthnicity('Black'), 'Black')
  assert.strictEqual(resolveEthnicity('Asian'), 'Asian')
  console.log('✅ resolveEthnicity passed')

  // 6. User sample parsing via parseDescription
  const userSample = `Aliases:
Dylann Vox, Dylan Vox, Dylan Voxe
Links:
https://www.iafd.com/person.rme/id=4bf65935-c38e-433c-a884-75e935e6d033
Gender:
Female
Country of birth:
United States
Ethnicity:
White
Nationality:
American

for pornstars


Birthday:
2000-01-09
Height:
158 cm (5 feet 2 inches)
Weight:
51 kg (112 lbs)
Hair color:
Blonde
Tattoos:
Yes
Breast size:
34DD-24-34
Breast type:
Fake Tits`

  const parsed = parseDescription(userSample)
  assert.strictEqual(parsed.stats['Aliases'], 'Dylann Vox, Dylan Vox, Dylan Voxe')
  assert.strictEqual(parsed.stats['Gender'], 'Female')
  assert.strictEqual(parsed.stats['Country of birth'], 'United States')
  assert.strictEqual(parsed.stats['Ethnicity'], 'White')
  assert.strictEqual(parsed.stats['Nationality'], 'American')
  assert.strictEqual(parsed.stats['Birthday'], '2000-01-09')
  assert.strictEqual(parsed.stats['Height'], '158 cm (5 feet 2 inches)')
  assert.strictEqual(parsed.stats['Weight'], '51 kg (112 lbs)')
  assert.strictEqual(parsed.stats['Hair Color'], 'Blonde')
  assert.strictEqual(parsed.stats['Tattoos'], 'Yes')
  assert.strictEqual(parsed.stats['Breast size'], '34DD-24-34')
  assert.strictEqual(parsed.stats['Breast type'], 'Fake Tits')
  console.log('✅ parseDescription user sample test passed')

  // 7. formatIafdDescription round-trip (no links)
  const formatted = formatIafdDescription({
    aliases: ['Dylan Vox', 'Dylan Voxe'],
    gender: 'Female',
    countryOfBirth: 'United States',
    ethnicity: 'White',
    nationality: 'American',
    birthday: '2000-01-09',
    height: '158 cm (5 feet 2 inches)',
    weight: '51 kg (112 lbs)',
    hairColor: 'Blonde',
    tattoos: 'Yes',
    breastSize: '34DD-24-34',
    breastType: 'Fake Tits',
  })

  assert.strictEqual(formatted.includes('Links:'), false)
  const roundTripParsed = parseDescription(formatted)
  assert.strictEqual(roundTripParsed.stats['Aliases'], 'Dylan Vox, Dylan Voxe')
  assert.strictEqual(roundTripParsed.stats['Birthday'], '2000-01-09')
  assert.strictEqual(roundTripParsed.stats['Breast size'], '34DD-24-34')
  assert.strictEqual(roundTripParsed.stats['Breast type'], 'Fake Tits')
  assert.strictEqual(roundTripParsed.stats['Links'], undefined)
  console.log('✅ formatIafdDescription round-trip passed')

  console.log('\n🎉 ALL TESTS PASSED!\n')
}

runTests().catch((err) => {
  console.error('❌ Test failed:', err)
  process.exit(1)
})
