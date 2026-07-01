import { useState } from 'react'
import './App.css'

function ProfileCard({name, role, country}) {
  return(
    <div className='card'>
      <h1>{name}</h1>
      <h3>{role}</h3>
      <h3>{country}</h3>
      <button>View Profile</button>
    </div>
  )
}

function App() {
  return(
    <div>
      <ProfileCard 
        name = "Lucifer"
        role = "Frontend Developer"
        country = "India"
      />
<br />
      <ProfileCard 
        name = "Zarvis"
        role = "Backend Developer"
        country = "Germany"
      />
<br />
      <ProfileCard 
        name = "Omnitrex"
        role = "Fullstack Developer"
        country = "Amercia"
      />
    </div>
  )
}

export default App
