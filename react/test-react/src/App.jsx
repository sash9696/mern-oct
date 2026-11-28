// function App(){

//   const element  = <h1>Hello World</h1>
//   console.log(element)

//   return <h1>App Component</h1>
// }

// export default App

// function Header(){
//   return <h1>My Application</h1>
// }

// function App(){

//   return (
//     <div>
//       <Header/>
//       <p>WElcome to React</p>
//     </div>
//   )
// }

// export default App

// Component reusability

// function ProductCard(){
//   return (
//     <div>
//       <h2>Laptop</h2>
//       <p>Price : $500</p>
//       <button>Buy now</button>
//     </div>
//   )
// }

// function App(){
//   return (
//     <>
//       <ProductCard/>
//       <ProductCard/>
//       <ProductCard/>
//     </>
//   )
// }

// export default App

// props -> they are objects
// properties it allows us to pass data from parent component to child component like
//we pass arguments to javascript functions
// props are read only i.e immutable

// function ProductCard(props){
//   console.log(props)
//   return (
//     <div>
//       <h2>{props.name}</h2>
//       <p>Price : ${props.price}</p>
//       <button>Buy now</button>
//     </div>
//   )
// }

// function ProductCard({name = "Unknown product", price}){
//   return (
//     <div>
//       <h2>{name}</h2>
//       <p>Price : ${price}</p>
//       <button>Buy now</button>
//     </div>
//   )
// }

// function App(){
//   return (
//     <>
//       <ProductCard name="Laptop" price={1000}  />
//       <ProductCard name="Phone" price={500} />
//       <ProductCard name="Watch" price={100} />
//     </>
//   )
// }

// export default App

function ProductCard({id, name = "Unknown product", onBuy }) {
  return (
    <div>
      <h2>{name}</h2>

      <button onClick={() => onBuy(id)}>Buy now</button>
    </div>
  );
}

function App() {
  function handleBuy(id) {
    alert(`Product purchased with id ${id}`);
  }

  return (
    <>
      <ProductCard id={1} name="Laptop" onBuy={handleBuy} />

      <ProductCard id={2} name="Mobile" onBuy={handleBuy} />

      <ProductCard id={3} name="Watch" onBuy={handleBuy} />
    </>
  );
}

export default App;
