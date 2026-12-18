import React from 'react'
import axios from "axios"

function App() {
  async function getRes(){
    // const res = await fetch("http://localhost:8000")
    // let data = res.json()
    // data
    // .then((e) => {
    //   console.log(e);
    // })
    // .catch((e) => {
    //   console.log(e);
    // })

    axios.get("http://localhost:8000")
    .then((e) => {
      console.log(e);
    })
    .catch((e) => {
      console.log(e);
    })
  }

  return (
    <div>
        <button onClick = {() => getRes()}>Send</button>
    </div>
  )
}

export default App