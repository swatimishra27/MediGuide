import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Loader2 } from 'lucide-react'

const Home = lazy(() => import('../pages/Home'))
const MedicineDetails = lazy(() => import('../pages/MedicineDetails'))
const MedicineList = lazy(() => import('../pages/MedicineList'))
const About = lazy(() => import('../pages/About'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Loader2 size={32} className="animate-spin text-sky-500" />
    </div>
  )
}

export function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/medicines" element={<MedicineList />} />
        <Route path="/medicine/:name" element={<MedicineDetails />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Suspense>
  )
}

export default AppRouter
