function Coursecard() {
  function buycourse(){
    console.log("Purchased");
  }
  return (
    <div className="container">

      <div className="card">
        <h2>MERN</h2>
        <p>Tutor: Bhuvana</p>
        <p>Duration: 6 months</p>
        <p>Price: ₹2500</p>
        <button onClick={"buycourse=()"}>Purchase</button>
      </div>

      <div className="card">
        <h2>Computer Design</h2>
        <p>Tutor: Sughashini</p>
        <p>Duration: 3 months</p>
        <p>Price: ₹2000</p>
        <button onClick={buycourse}>Purchase</button>
      </div>

      <div className="card">
        <h2>Advanced Java Programming</h2>
        <p>Tutor: Dharanya</p>
        <p>Duration: 4 months</p>
        <p>Price: ₹3000</p>
        <button onClick={()=>alert("Purchased")}>Purchase</button>
      </div>

    </div>
  )
}

export default Coursecard