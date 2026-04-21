import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Custom plugin to serve compliance logs
function complianceLogPlugin() {
  return {
    name: 'compliance-log-plugin',
    configureServer(server) {
      server.middlewares.use('/api/compliance', (req, res, next) => {
        const logPath = 'C:\\Projects\\aerial-operations\\compliance_log.csv';
        try {
          if (fs.existsSync(logPath)) {
            const data = fs.readFileSync(logPath, 'utf8');
            const lines = data.trim().split('\n').filter(l => l && !l.startsWith('TIMESTAMP'));
            const lastFive = lines.slice(-5).map(line => {
              const [timestamp, action, status, pilot] = line.split(',');
              return { timestamp, action, status, pilot };
            });
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ logs: lastFive }));
          } else {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'Log file not found' }));
          }
        } catch (error) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'Internal Server Error' }));
        }
      });
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), complianceLogPlugin()],
})
