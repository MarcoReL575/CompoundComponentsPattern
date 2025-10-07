import { NavLink, Outlet } from "react-router";

export default function DashboardView() {
  return (
    <>
        <nav>
            <ul className="space-x-4 flex items-center">
                <li>
                    <NavLink to={'/'} className={({isActive})=> isActive ? 'border-b-2 border-white transition-all duration-200 ease p-1': '' }>
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to={'/shopping'} className={({isActive})=> isActive ? 'border-b-2 border-white transition-all duration-200 ease p-1': '' }>
                        Shopping
                    </NavLink>
                </li>
            </ul>
        </nav>
        <section className="container mx-auto mt-10">
            <Outlet />
        </section>
    </>
  )
}
