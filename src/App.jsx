import './App.css'
import { Routes, Route } from "react-router-dom";
import Header from './layouts/header/Header/Header'
import LayoutWrapper from './layouts/LayoutWrapper'

function App() {

  return (
      <LayoutWrapper>
        <Routes>
          <Route path="/" element={<Header />} />
        </Routes>
      </LayoutWrapper>
  )
}

export default App;
