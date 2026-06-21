import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './store'
import GlobalStyle from './styles/GlobalStyle'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Restaurante from './pages/Restaurante'

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <GlobalStyle />
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurante/:id" element={<Restaurante />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </Provider>
  )
}

export default App
