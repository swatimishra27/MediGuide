import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import AppRouter from './router'
import './App.css'

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
        <AppRouter />
      </div>
      <Footer />
    </div>
  )
}
