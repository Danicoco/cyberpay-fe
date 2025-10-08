import { QueryClient, QueryClientProvider } from 'react-query'
import './App.css'
import Home from './pages/home'

const queryClient = new QueryClient({
  defaultOptions: {
    mutations: {
      retry: false
    }
  }
})

function App() {

  return (
    <>
    <QueryClientProvider client={queryClient}>
    <Home />      
    </QueryClientProvider>
    </>
  )
}

export default App
