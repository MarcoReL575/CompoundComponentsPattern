import { BrowserRouter, Route, Routes } from 'react-router'
import DashboardView from './pages/DashboardView'
import ShoppingPage from './02-component-patterns/pages/ShoppingPage'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<DashboardView />}>
          <Route path='/shopping' element={ <ShoppingPage /> } />

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
