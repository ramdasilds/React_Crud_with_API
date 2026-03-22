
import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom"

import Home from "./component/Home.jsx";
import Read from "./component/Read.jsx";
import Create from "./component/Create.jsx";
import Update from "./component/Update.jsx";
import Search from "./component/Search.jsx";
import Header from "./component/Header.jsx";
import Menu from "./component/Menu.jsx";
import Footer from "./component/Footer.jsx";

function App() {
  return (
    <>
    <BrowserRouter>
    <Header/>
    <Menu/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/read" element={<Read/>}/>
      <Route path="/create" element={<Create/>}/>
      <Route path="/update/:id" element={<Update />} />
      <Route path="/search" element={<Search/>}/>
          </Routes>
          <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App



// import React from 'react'
// import {BrowserRouter,Routes,Route} from "react-router-dom" 

// import Home from './pages/Home'
// import About from './pages/About'
// import News from './pages/News'
// import Menu from './pages/Menu'
// import Header from './pages/Header'
// import Footer from './pages/Footer'

// function App() {
//   return (
//     <>
//     <BrowserRouter>
//     <Header/>
//     <Menu/>
//     <Routes>
//       <Route path='/' element={<Home/>}/>
//       <Route path='/about' element={<About/>}/>
//       <Route path='/news' element={<News/>}/>
//     </Routes>
//     <Footer/>
//     </BrowserRouter>
//     </>
//   )
// }

// export default App



// /*import React from 'react'
// import {BrowserRouter,Routes,Route} from "react-router-dom"

// import About from './About'
// import Home from './Home'
// import News from './News'

// import Menu from './Menu'

// function App() {
//   return (
//     <>
//     <BrowserRouter>
//     <Menu/>
//     <Routes>
//       <Route path="/" element={<Home/>} />
//       <Route path="/about" element={<About/>} />
//       <Route path="/news" element={<News/>} />
//       <Route path="*" element={<h2>404 not found</h2>} />
//     </Routes>
//     </BrowserRouter>
//     </>
//   )
// }

// export default App
// */


// /*
// import React from 'react'
// import {BrowserRouter,Routes,Route,Link} from "react-router-dom"

// import About from './About'
// import Home from './Home'
// import News from './News'

// function App() {
//   return (
//     <>
//     <BrowserRouter>
//     <Link to="/">Home</Link>
//     <Link to="/about">About</Link>
//     <Link to="/news">News</Link>
//     <Routes>
//       <Route path="/" element={<Home/>} />
//       <Route path="/about" element={<About/>} />
//       <Route path="/news" element={<News/>} />
//       <Route path="*" element={<h2>404 not found</h2>} />
//     </Routes>
//     </BrowserRouter>
//     </>
//   )
// }

// export default App
// */


// /*
// import React from 'react'
// import {BrowserRouter,Routes,Route} from "react-router-dom"

// import About from './About'
// import Home from './Home'
// import News from './News'

// function App() {
//   return (
//     <>
//     <BrowserRouter>
//     <a href="/">Home</a>
//     <a href="/about">About</a>
//     <a href="/news">News</a>
//     <Routes>
//       <Route path="/" element={<Home/>} />
//       <Route path="/about" element={<About/>} />
//       <Route path="/news" element={<News/>} />
//       <Route path="*" element={<h2>404 not found</h2>} />
//     </Routes>
//     </BrowserRouter>
//     </>
//   )
// }

// export default App

// */



// // ROUTING
// /*
// import React from 'react'
// import {BrowserRouter,Routes,Route} from "react-router-dom"

// function App() {
//   return (
//     <>
//     <BrowserRouter>
//     <Routes>
//       <Route path="/" element={<h2>this is home</h2>} />
//       <Route path="/about" element={<h2>this is about</h2>} />
//       <Route path="/news" element={<h2>this is news</h2>} />
//       <Route path="*" element={<h2>404 not found encrypted</h2>} />
//     </Routes>
//     </BrowserRouter>
    
//     </>
//   )
// }

// export default App
// */






// // import React from 'react'
// // import "./app.css"

// // function App() {
// //   return (
// //     <>
// //     <div className='main data'>
// //       <h2>Lorem, ipsum dolor.</h2>
// //     </div>
// //     </>
// //   )
// // }

// // export default App



// // import React from 'react'

// // function App() {
// //   return (
// //     <>
// //     <button onClick={changetheme}>click</button>

// //     </>
// //   )
// // }

// // export default App



// // import React, { Component } from 'react'

// // export default class App extends Component {
// //   render() {
// //     return (
// //       <>
// //       <h1>this is classs compo ramdasilds</h1>
      
      
// //       </>
// //     )
// //   }
// // }



// // STATE FUNCTION

// /*
// import React, { Component } from 'react'

// export default class App extends Component {
//   constructor(){
//     super()
//     this.state={
//       no:50
//     }
//   }
//   inc=()=>{
//     this.setState({no:this.state.no+1})
//   }

//     dec=()=>{
//     this.setState({no:this.state.no-1})
//   }

//   render() {
//     return (
//       <>
//       <button onClick={this.inc}>increment</button>
//       <span>{this.state.no}</span>
//       <button onClick={this.dec}>decrement</button>
//       </>
//     )
//   }
// }
// */



// // import React, { Component } from 'react'

// // export default class App extends Component {
// //   state={
// //     name:"amit",
// //     age:"38"
// //   }
// //   show=()=>{
// //     this.setState({name:"sumit" ,age:45})
// //   }
// //   render() {
// //     return (
// //       <>
// //       <h2>App components</h2>
// //       <p>ur name ={this.state.name} </p>
// //       <p>ur age{this.state.age} </p>
// //       <button onClick={this.show}>click</button>
      
      
// //       </>
// //     )
// //   }
// // }





// // import React, { Component } from 'react'

// // export default class App extends Component {
// //   show=(cat)=>{
// // console.log(cat+"- button click")
// //   }
// //   render() {
// //     return (
// //      <>
// //      <h2>this is app componenets</h2>
// //      <button onClick={()=>{this.show('laptop')}}>laptop</button>
// //      <button onClick={()=>{this.show('mobile')}}>mobile</button>

// //      <button onClick={()=>{this.show('shirt')}}>shirt</button>

     
     
// //      </>
// //     )
// //   }
// // }



// // import React, { Component } from 'react'

// // export default class App extends Component {
// //   show=()=>{
// // console.log("button click")
// //   }
// //   render() {
// //     return (
// //      <>
// //      <h2>this is app componenets</h2>
// //      <button onClick={this.show}>click</button>
     
     
// //      </>
// //     )
// //   }
// // }
















// // import React, { Component } from 'react'

// // export default class App extends Component {
// //   constructor(props) {
// //     super(props)
// //     this.state={
// //       name:"amit",
// //       age:20,
// //       scity:this.props.city
// //     }
// //   }
// // }


// /* import React, { Component } from 'react'

// export default class App extends Component {

//   state ={
//     name:"amit",
//     age:"26",
//     city:"agra"
//   }
//   render() {
//     return (
//       <>
//       <h2>this is class components</h2>
//       <p>User Name={this.state.name} age={this.state.age} and city={this.state.city}</p>
      
//       </>
//     )
//   }
// }

// */


// /*
// import React, { Component } from 'react'

// class Button extends Component {
//   render() {
//     return (
//    <>
//    <button>{this.props.name}</button>
//    </>
//     )
//   }
// }


// function App() {
//   return (
//     <>
//     <h1>this is app components</h1>
    
//     </>
//   )
// }

// export default App
// */

// // import User from "./User"

// // function App() {
// //   return (
// //     <>
// //     <h2> This is App components</h2>
// //     <hr />
// //     <User>2005Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quisquam beatae voluptatem possimus doloribus cumque itaque iusto pariatur. Quas praesentium dicta soluta aliquid exercitationem reiciendis dolor, iusto adipisci at dolorem facilis facere magnam voluptatem ad eveniet necessitatibus ea! Quam molestiae asperiores itaque officiis fugit, nobis quisquam maiores deserunt minima reiciendis sequi?</User>

// //      <hr />
// //     <User>2015Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quisquam beatae voluptatem possimus doloribus cumque itaque iusto pariatur. Quas praesentium dicta soluta aliquid exercitationem reiciendis dolor, iusto adipisci at dolorem facilis facere magnam voluptatem ad eveniet necessitatibus ea! Quam molestiae asperiores itaque officiis fugit, nobis quisquam maiores deserunt minima reiciendis sequi?</User>

// //      <hr />
// //     <User>2010 Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quisquam beatae voluptatem possimus doloribus cumque itaque iusto pariatur. Quas praesentium dicta soluta aliquid exercitationem reiciendis dolor, iusto adipisci at dolorem facilis facere magnam voluptatem ad eveniet necessitatibus ea! Quam molestiae asperiores itaque officiis fugit, nobis quisquam maiores deserunt minima reiciendis sequi?</User>
    
// //     </>
// //   )
// // }

// // export default App




// /*
// import React, { Component } from 'react'
// import User from "./User";

// export default class App extends Component {
//   render() {
//     return (
//       <>
//       <h1>this is class based components</h1>
//       <hr />
//       <User name="amit" roll ="1252"/>
//       <hr />
//       <User name="sumit" roll ="125540"/>
//       <hr />
//       <User name="astha" roll="12525562"/>
//       </>
//     )
//   }
// }
// */



// // import React from 'react'
// // import User from './User'

// // function App() {
// //   return (
// //     <>
// //     <h1>this is components</h1>
// //     <hr />
// //     <User idata="item1.jpg"/>
// //      <hr />
// //     <User idata="item2.jpg"/>
// //      <hr />
// //     <User idata="item3.jpg"/>
// //      <hr />
// //     <User  idata="item1.jpg"/>

    
    
// //     </>
// //   )
// // }

// // export default App






// // install ES7 ----------
// // rfce   ----------Function
// // rafce  -----------ARROW FUNCTION

// //  rcc --------CLASS BASED FUNCTION

// /*
// import React from 'react'

// function App() {
//   return (
//   <>
//   <h2>this is app function based components </h2>
//   </>
//   )
// }

// export default App

// */
// /*

// import React from 'react'

// import User from './User'

// function App() {
//   return (
//   <>
//   <h2>this is app function based components </h2>
//   <hr />
//   <User name="astha" age="20"/>
//   <hr />
//   <User name="ram" age="25"/>
//   <hr />
//   <User name="manu" age="27"/>
//   </>
//   )
// }

// export default App

// */