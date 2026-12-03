import fs from 'node:fs'
import path from 'node:path'
import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

const ALLOWED_FORMATS: Record<string, { file: string; mime: string }> = {
  webm: { file: 'hero-banner.webm', mime: 'video/webm' },
  mp4: { file: 'hero-banner.mp4', mime: 'video/mp4' },
}

const BLOCKED_UA_RE = /\b(curl|wget|python-requests|python-urllib|httpie|aria2|yt-dlp|youtube-dl|ffmpeg|idm|scrapy)\b/i

function isAuthorizedVideoRequest(req: NextRequest): boolean {
  const ua = req.headers.get('user-agent') || ''
  if (!ua || BLOCKED_UA_RE.test(ua)) return false

  // Block direct address-bar navigation / document downloads
  const fetchDest = (req.headers.get('sec-fetch-dest') || '').toLowerCase()
  const fetchMode = (req.headers.get('sec-fetch-mode') || '').toLowerCase()
  const fetchSite = (req.headers.get('sec-fetch-site') || '').toLowerCase()

  if (fetchDest === 'document' || fetchMode === 'navigate') return false
  if (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'same-site') return false

  // Verify same-host Referer when present (prevents competitor hotlinking)
  const referer = req.headers.get('referer')
  const host = (req.headers.get('host') || '').toLowerCase()
  if (referer && host) {
    try {
      const refHost = new URL(referer).host.toLowerCase()
      if (refHost !== host) return false
    } catch {
      return false
    }
  } else if (!fetchSite) {
    // Neither Referer nor Sec-Fetch-Site present -> likely direct scraper/downloader
    return false
  }

  return true
}

export async function GET(req: NextRequest) {
  if (!isAuthorizedVideoRequest(req)) {
    return new NextResponse('Forbidden', {
      status: 403,
      headers: {
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    })
  }

  const fmt = (req.nextUrl.searchParams.get('f') || 'mp4').toLowerCase()
  const entry = ALLOWED_FORMATS[fmt]
  if (!entry) {
    return new NextResponse('Not Found', { status: 404 })
  }

  const filePath = path.join(process.cwd(), 'private-media', entry.file)
  if (!fs.existsSync(filePath)) {
    return new NextResponse('Not Found', { status: 404 })
  }

  const stat = fs.statSync(filePath)
  const fileSize = stat.size
  const range = req.headers.get('range')

  const baseHeaders: Record<string, string> = {
    'Content-Type': entry.mime,
    'Accept-Ranges': 'bytes',
    'Content-Disposition': 'inline',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex, nofollow',
    'Cache-Control': 'private, max-age=3600',
  }

  if (range) {
    const match = range.match(/bytes=(\d*)-(\d*)/)
    if (!match) {
      return new NextResponse('Invalid Range', {
        status: 416,
        headers: { 'Content-Range': `bytes */${fileSize}` },
      })
    }

    const start = match[1] ? parseInt(match[1], 10) : 0
    const end = match[2] ? Math.min(parseInt(match[2], 10), fileSize - 1) : fileSize - 1

    if (isNaN(start) || isNaN(end) || start > end || start >= fileSize) {
      return new NextResponse('Range Not Satisfiable', {
        status: 416,
        headers: { 'Content-Range': `bytes */${fileSize}` },
      })
    }

    const chunkSize = end - start + 1
    const nodeStream = fs.createReadStream(filePath, { start, end })
    const webStream = new ReadableStream({
      start(controller) {
        nodeStream.on('data', (chunk) => controller.enqueue(chunk))
        nodeStream.on('end', () => controller.close())
        nodeStream.on('error', (err) => controller.error(err))
      },
      cancel() {
        nodeStream.destroy()
      },
    })

    return new NextResponse(webStream, {
      status: 206,
      headers: {
        ...baseHeaders,
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Content-Length': String(chunkSize),
      },
    })
  }

  const nodeStream = fs.createReadStream(filePath)
  const webStream = new ReadableStream({
    start(controller) {
      nodeStream.on('data', (chunk) => controller.enqueue(chunk))
      nodeStream.on('end', () => controller.close())
      nodeStream.on('error', (err) => controller.error(err))
    },
    cancel() {
      nodeStream.destroy()
    },
  })

  return new NextResponse(webStream, {
    status: 200,
    headers: {
      ...baseHeaders,
      'Content-Length': String(fileSize),
    },
  })
}

