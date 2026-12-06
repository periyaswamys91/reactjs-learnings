import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import HelloWorld from './HellowWorld.jsx'
import Dashboard from './Dashboard.jsx'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'

createRoot(document.getElementById('root')).render(
 <div>
  <Dashboard />
 </div>
)
