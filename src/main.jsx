import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserCard from './components/UserCard.jsx'
import reactLogo from './assets/react.svg'
import Button from './components/Button.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserCard name="Artur Pejda" role="Kasjer" avatarUrl={reactLogo} isOnline={true}  />
    <UserCard name="Wlazinek Kochany" role="Pomocnik" avatarUrl={reactLogo} isOnline={true}  />
    <UserCard name="Fifszton DDD" role="Sprzedawca" avatarUrl={reactLogo} isOnline={true}  />
    <Button label="Click me" variant="primary" size="sm" />
    <Button label="Click me2" variant="danger" size="md" />
    <Button label="Click me3" variant="secondary" size="lg" disabled />

  </StrictMode>,
)
