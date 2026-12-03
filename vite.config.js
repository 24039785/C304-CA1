// Import Vite configuration support.
import { defineConfig } from 'vite'
// Import the React plugin for JSX support.
import react from '@vitejs/plugin-react'

// Export the Vite configuration.
export default defineConfig({
  // Register React transformation and Fast Refresh.
  plugins: [react()],
  // Configure the local development server.
  server: {
    // Listen on port 5000.
    port: 5000
  }
})