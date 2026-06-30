import { useState } from 'react'
import './App.css'

function ProfileCard(props) {
  return(
    <div>
      <h1>{props.name}</h1>
      <h3>{props.role}</h3>
      <h3>{props.country}</h3>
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
