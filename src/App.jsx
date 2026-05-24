import { useState } from 'react'
import sheImg from './assets/she.jpg' 
import './App.css'

function App() {
 
  const [count, setCount] = useState(0)

 
  const student = {
    name: "Sheila Mae Pyponco",
    age: 21,
    location: "Manjuyod, Negros Oriental",
    about: "I am a student who enjoys relaxing, playing games, and spending time doing things I love.",
    hobbies: ["Sleeping", "Playing games"],
    favoriteFood: "Sea foods"
  }

  return (
    <>
      <section id="center">
        {/* Profile Header */}
        <div className="hero">
          <img src={sheImg} className="profile-pic" alt="Profile" />
        </div>

        <div className="profile-info">
          <h1>{student.name}</h1>
          <p className="subtitle">Student & Boutan</p>
          
          <div className="details-grid">
            <p><strong>Age:</strong> {student.age}</p>
            <p><strong>Address:</strong> {student.location}</p>
          </div>

          <hr />

          <div className="bio-section">
            <h3>About Me</h3>
            <p>{student.about}</p>
          </div>

          <div className="preferences">
            <h3>Favorite Hobbies</h3>
            <ul>
              {student.hobbies.map((hobby, index) => (
                <li key={index}>{hobby}</li>
              ))}
            </ul>

            <h3>Favorite Food</h3>
            <p>{student.favoriteFood}</p>
          </div>
        </div>

        
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App