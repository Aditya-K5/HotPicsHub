// Imported first by every test file.
//
// `CACHE_LOGGING=off` keeps the cache observability logger quiet so the test
// output stays readable. The logger resolves this flag on every call, so
// assigning it here (module scope, before any test callback runs) is enough.
process.env.CACHE_LOGGING = 'off'

export {}