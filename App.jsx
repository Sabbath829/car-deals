import { useEffect, useState } from 'react'
import axios from 'axios'

export default function App() {
  const [vehicles, setVehicles] = useState([])

  useEffect(() => {
    fetchVehicles()
  }, [])

  const fetchVehicles = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/vehicles')
      setVehicles(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div style={{padding:'40px', fontFamily:'Arial'}}>
      <h1>Sabbath Deal Expertise</h1>
      <p>Vehicle Marketplace</p>

      <div>
        {vehicles.map((car, index) => (
          <div key={index} style={{
            border:'1px solid #ccc',
            padding:'20px',
            marginBottom:'10px',
            borderRadius:'10px'
          }}>
            <h3>{car.name}</h3>
            <p>{car.type}</p>
            <strong>{car.price}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}
