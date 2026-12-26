import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { Readable } from 'node:stream'
import { fileURLToPath, URL } from 'node:url'
import { handleChat } from './server/chat.js'

// Serves /api/chat during `npm run dev`; on Netlify, netlify/functions/chat.js does it.
const devChatApi = () => ({
  name: 'dev-chat-api',
  configureServer(server) {
    server.middlewares.use('/api/chat', async (req, res) => {
      try {
        const chunks = []
        for await (const chunk of req) chunks.push(chunk)
        const response = await handleChat(
          new Request('http://localhost/api/chat', {
            method: req.method,
            body: chunks.length ? Buffer.concat(chunks) : undefined,
          }),
        )
        res.writeHead(response.status, Object.fromEntries(response.headers))
        if (!response.body) return res.end()
        const body = Readable.fromWeb(response.body)
        body.on('error', () => res.destroy())
        res.on('close', () => body.destroy())
        body.pipe(res)
      } catch (error) {
        console.error(error)
        res.destroy()
      }
    })
  },
})

export default defineConfig(({ mode }) => {
  // Make the key from .env.local visible to the dev API only, never to browser code.
  Object.assign(process.env, loadEnv(mode, process.cwd(), 'GEMINI_'))

  return {
    plugins: [react(), devChatApi()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
