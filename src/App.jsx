import User from "./User"
import College from "./College"
import Student from "./Student"
import { useState } from "react"
import Wrapper from "./Wrapper"

function App() {

  // let userName = "Md Mizanur Rahman"
  // let userAge = 20
  // let userEmail = "mizanur@gmail.com"

  let userObject = {
    name: "Md Mizanur Rahman",
    age: 20,
    email: "mizanur@gmail.com"
  }

  let userObject2 = {
    name: "Prof Mizanur Rahman",
    age: 40,
    email: "mizanur2@gmail.com"
  }

  let collegeName = ["Daffodil International University","Chittagong University of Engineering & Technology","Comilla University","University of Chittagong"]

  const [student, setStudent] = useState()

  return (
    <>
      <h2>Props in React JS</h2>

      <Wrapper color="orange">
        <h1>Wrapper Component</h1>
      </Wrapper>
      <Wrapper>
        <h1>Hello Admin</h1>
        <p style={{ color: "green" }}>My Name is Md Mizanur Rahman</p>
        <h2>This is a Wrapper</h2>
      </Wrapper>

      { student && <Student name={student} />}

      <button onClick={() => setStudent("Md Mizanur Rahman")}>Update Me</button>

      {/* <User name={userName} age={userAge} email={userEmail}/> */}
      <College name={collegeName[2]} />      
      <User user={userObject} />
      <User user={userObject2} />
    </>
  )
}

export default App
