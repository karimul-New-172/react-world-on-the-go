import { Suspense } from 'react'
import './App.css'
import Countries from './components/countries/Countries'

function App() {
  // 
  const countryPromise = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json())

  return (
    <div className='container'>
      <Suspense fallback={<h3>Countries are Loading...</h3>}>
        <Countries countryPromise={countryPromise}></Countries>
      </Suspense>
    </div>
  )
}

export default App
