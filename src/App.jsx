import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HistoryPage from './pages/HistoryPage'
import EditorPage from './pages/EditorPage'
import HomePage from './pages/HomePage'

function App() {
  
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={< Layout/>}>
            <Route index element={<HomePage />}/>
            <Route path='/history' element={<HistoryPage />}/>
            <Route path='/editor' element={<EditorPage />}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
