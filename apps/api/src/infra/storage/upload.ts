import { createWriteStream, mkdirSync, existsSync } from 'fs'
import { join } from 'path'
import { pipeline } from 'stream/promises'
import type { MultipartFile } from '@fastify/multipart'

const UPLOADS_DIR = join(process.cwd(), 'public', 'uploads', 'receitas')

if (!existsSync(UPLOADS_DIR)) {
  mkdirSync(UPLOADS_DIR, { recursive: true })
}

export async function salvarImagemReceita(file: MultipartFile): Promise<string> {
  const ext = file.filename.split('.').pop()?.toLowerCase() ?? 'jpg'
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
  const filepath = join(UPLOADS_DIR, filename)
  await pipeline(file.file, createWriteStream(filepath))
  return `/uploads/receitas/${filename}`
}