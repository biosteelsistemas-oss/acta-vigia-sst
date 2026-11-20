// Crea la tabla votos_vigia en Supabase. Uso: npm run crear-tabla (lee POSTGRES_URL_NON_POOLING de .env.local).
import { readFileSync } from 'node:fs'
import pg from 'pg'

const url = process.env.POSTGRES_URL_NON_POOLING
if (!url) throw new Error('Falta POSTGRES_URL_NON_POOLING.')
const client = new pg.Client({ connectionString: url.replace(/[?&]sslmode=[^&]*/, ''), ssl: { rejectUnauthorized: false } })
await client.connect()
await client.query(readFileSync(new URL('../supabase/esquema.sql', import.meta.url), 'utf8'))
const { rows } = await client.query('select count(*)::int as votos from public.votos_vigia')
console.log('Tabla votos_vigia lista. Votos:', rows[0].votos)
await client.end()
