import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


const container = document.getElementById('root');

const root = createRoot(container);

//it creates a react root associated with DOM container
// react can now manage the contents of that container


root.render(<App/>)

// tells react to render App component inside the root

