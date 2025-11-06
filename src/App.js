import logo from './logo.svg';
import './App.css';
import { BookList } from './BookList';
import { BookList2 } from './BookList2';
import { Iteration } from './Iteration';
import { Iteration2 } from './Iteration2';
import { BookList3 } from './BookList3';
import { BookList4 } from './BookList4';
import { UseStateData01 } from './useState/UseStateData01';
import { MyEvent } from './useState/MyEvents/MyEvent';
import { UseStateCounter } from './useState/UseStateCounter';
import { UseStateArrayOfObjects } from './useState/UseStateArrayOfObjects';
import { UseStateArrayOfObjects2 } from './useState/UseStateArrayOfObjects2';
import { UseState02 } from './useState/UseState02';

import { UseEffectChangeName } from './UseEffect/UseEffectChangeName';
import { UserEffectGithubUsers } from './UseEffect/UserEffectGithubUsers';
import { UseEffectGitHubUsers2 } from './UseEffect/UseEffectGitHubUsers2';
import { UseEffectChangeName2 } from './UseEffect/UseEffectChangeName2';
import { Display } from './UseEffect/Display';
import { AndOrOperators } from './conditionalRendering/AndOrOperators';
import { ControlledInputForm } from './Forms/ControlledInputForm';
import { MultipleInputForm } from './Forms/MultipleInputForm';
// import { UseRefHook } from './UseREfHook/UseRefHook';
import { GitHubUserSearch } from './Forms/GitHubUserSearch';
import  MultipleInputForms  from './Forms/MultipleInputForms';
import { UseEffectGitHubUsers4 } from './UseEffect/UseEffectGitHubUsers4';
import { ControlledInputForm2 } from './Forms/ControlledInputForm2';
import { MultipleInputForms2 } from './Forms/MultipleInputForms2';
import { GithubUserSearch2 } from './Forms/GithubUserSearch2';
import { UseRefHook } from './UseRef/UseRefHook';
import { UseRefHook2 } from './UseREfHook/UseRefHook2';
import { Router } from 'react-router-dom';
import { Route } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';
import { Routes } from 'react-router-dom';
import { Home } from './Routing2/Home';
import { About } from './Routing2/About';
import { Main } from './Routing2/Main';
import { PageNotFound } from './Routing2/PageNotFound';
import { Products } from './Routing2/Products';
import { SingleProduct } from './Routing2/SingleProduct';
import { Login } from './Routing2/Login';
import { useState } from 'react';
import { Dashboard } from './Routing2/Dashboard';
import { ProtectedRoute } from './Routing2/ProtectedRoute';
import { AllProduct } from './ShopingCart/AllProduct';
import { Cart } from './ShopingCart/Cart';
import { Hero } from './Hero';
import ErrorBoundary from './ErrorBoundary';
import { Counter } from './Counter';
import { UseStateData } from './useState/UseStateData';
import { UseStateData03 } from './useState/MyEvents/UseStateData03';
import { UseStateCounter03 } from './useState/UseStateCounter03';
import { UseStateArrayOfObjects4 } from './useState/MyEvents/UseStateArrayOfObjects4';
import { UseEffect01 } from './UseEffect/UseEffect01';
import { ControllInputForm3 } from './Forms/ControllInputForm3';

function App() {
  var [user,setUser]=useState({fname:"",mail:""});
  var[cart,setCart]=useState([]);
  return (
    <article>
{/* <BrowserRouter> */}
{/* <Routes> */}
  {/* <Route path='/' element={<h1>I am Main Component</h1>}/>
  <Route path='/home' element={<h1>Home component</h1>}/>
  <Route path='about' element={<h1>About Component</h1>}/> */}

{/* <Route path='/' element={<Main/>}>
  <Route path='/home' element={<Home />}/>
  <Route path='/about' element={<About />}/>
  <Route path='/products' element={<Products />} />
  <Route path='/products/:productId' element={<SingleProduct />} />
  <Route path='/login' element={<Login setUser={setUser}/>} />
  {/* <Route path='/dashboard' element={<Dashboard user={user} />} />
  <Route  path='dashboard' element={<ProtectedRoute user={user}> <Dashboard user={user}/></ProtectedRoute>}/>
  <Route path='/dashboard' element={<Dashboard user={user} />} />
  <Route path='/allproducts' element={<AllProduct cart={cart} setCart={setCart}/>}/>
  <Route path='/cart' element={<Cart cart={cart} setCart={setCart}/>}/>
  <Route path='*' element={<PageNotFound />}/>
  </Route> */}
{/* </Routes> */}
{/* </BrowserRouter> */}
    {/* // <div>
    // <h3>jjlkp</h3>
    // <h1>Welcome to react App</h1>
    // <h2>Hello</h2>
    // </div> */}
{/* <h1>Welcome to react App</h1> */}
    
    {/*<h1>Welcome to react App</h1>
    <h2>Hello</h2>
    <Greet></Greet>
    <Greet2/>
    <Greeting/>
    <Greeting2/> 
    <BookList2/> 
    <Iteration/>
    <Iteration2/>

    <BookList3/>
      <BookList4/>
       <MyEvent/>
    <UseStateData01/>
  <UseStateCounter/>
  <UseStateArrayOfObjects/>

  <UseStateArrayOfObjects2/>*/}
 {/* <UseState02/> */}
 {/* <UseEffectChangeName/> */}
    {/* <UserEffectGithubUsers/> */}
    {/* <UseEffectGitHubUsers2/> */}
    {/* <UseEffectChangeName2/> */}
    {/* <UseEffectChangeName/> */}
    {/* <Display/> */}
    {/* <AndOrOperators/> */}
    {/* <ControlledInputForm/> */}
    {/* <MultipleInputForm/> */}
    {/* <UseRefHook/> */}
    {/* <GitHubUserSearch/> */}
    {/* <MultipleInputForms/> */}
    {/* <UseEffectGitHubUsers4/> */}
    {/* <AndOrOperators/> */}
    {/* <ControlledInputForm2/> */}
    {/* <MultipleInputForms2/> */}
    {/* <GithubUserSearch2/> */}
    {/* <UseRefHook/> */}
    {/* <UseRefHook2/> */}
    {/* <ErrorBoundary > <Hero heroname="Joker"/></ErrorBoundary> */}
    {/* <Counter/> */}
    {/* <UseStateData/> */}
    {/* <UseStateData03/> */}
    {/* <UseStateCounter03/> */}
    {/* <UseStateArrayOfObjects4/> */}
    {/* <UseEffect01/> */}
    <ControllInputForm3/>
    </article>
  );
}

//create Anonymous Function
var Greeting=function(){
  return(
    <div>
      <h1>Anonymous Function</h1>
    </div>
  )
}
//create Arrow Function
var Greeting2=()=>{

  return(
    <div>
      <h1>I am Arrow Function</h1>
    </div>
  )
}

var Greet=function (){
return (
  <div>
    <h1>This Anoymous Greet Function</h1>
  </div>
)
}

var Greet2=()=>{
  return(
    <div className="myclass">
      <h2 style={{color:"red",backgroundColor:"lightblue"}}>This Arrow Greet Function</h2>
    </div>
  )
}
export default App;
