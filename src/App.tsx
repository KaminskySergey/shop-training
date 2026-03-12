import { Link } from 'react-router-dom'
import { Container } from './components/Container'

function App() {

  return (
    <section className='pt-48 pb-24'>

      <Container className="flex justify-center">
        <Link
          to="/products"
          className="p-4 bg-blue-500 mt-2 rounded-4xl text-white"
        >
          Go to the products
        </Link>
      </Container>
    </section>
  )
}

export default App
