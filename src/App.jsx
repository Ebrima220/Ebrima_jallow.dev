import { Route, Routes } from 'react-router'
import SmoothScroll from './components/SmoothScroll'
import Layout from './components/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <SmoothScroll>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </SmoothScroll>
  )
}
