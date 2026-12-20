import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const SERVER_ONLY_ENV_KEYS = [
  'RESEND_API_KEY',
  'CONTACT_TO_EMAIL',
  'CONTACT_FROM_EMAIL',
  'CONTACT_AUTO_REPLY',
]

function createLocalContactApiPlugin(mode) {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      // Load private server env vars into Node dev process only; never expose to Vite client bundle
      const env = loadEnv(mode, process.cwd(), '')
      for (const key of SERVER_ONLY_ENV_KEYS) {
        if (env[key] && !process.env[key]) {
          process.env[key] = env[key]
        }
      }

      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (req.url && req.url !== '/' && req.url !== '') {
          return next()
        }

        const chunks = []
        let byteCount = 0
        const MAX_BODY_BYTES = 64 * 1024

        req.on('data', (chunk) => {
          byteCount += chunk.length
          if (byteCount <= MAX_BODY_BYTES) {
            chunks.push(chunk)
          }
        })

        req.on('end', async () => {
          if (byteCount > MAX_BODY_BYTES) {
            res.statusCode = 413
            res.setHeader('Content-Type', 'application/json')
            res.end(
              JSON.stringify({
                ok: false,
                code: 'PAYLOAD_TOO_LARGE',
                error: 'Request payload exceeds allowed size.',
              })
            )
            return
          }

          req.body = Buffer.concat(chunks).toString('utf8')

          const wrappedRes = {
            setHeader(name, value) {
              res.setHeader(name, value)
            },
            status(code) {
              res.statusCode = code
              return wrappedRes
            },
            json(payload) {
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify(payload))
              return wrappedRes
            },
          }

          try {
            const { default: contactHandler } = await server.ssrLoadModule(
              '/api/contact.js'
            )
            await contactHandler(req, wrappedRes)
          } catch {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(
              JSON.stringify({
                ok: false,
                code: 'SERVER_ERROR',
                error: 'Something went wrong. Please try again later.',
              })
            )
          }
        })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), createLocalContactApiPlugin(mode)],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/recharts') ||
            id.includes('node_modules/d3-')
          ) {
            return 'vendor-charts'
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor-motion'
          }
          if (id.includes('node_modules/react-router')) {
            return 'vendor-router'
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons'
          }
          if (id.includes('node_modules/react')) {
            return 'vendor-react'
          }
          return undefined
        },
      },
    },
  },
}))
