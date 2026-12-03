import { Outlet } from 'react-router'
import Navbar from './Navbar'
import HashScroll from './HashScroll'

export default function Layout() {
  return (
    <div className="overflow-x-hidden max-w-[100vw]">
      <HashScroll />
      <Navbar />
      <Outlet />
    </div>
  )
}
