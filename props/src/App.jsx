import { Component } from "react";
import Child from "./Child";
import Cards from "./Cards";
class App extends Component{
  render(){
    return <>
    {/* <Child ename="arjun" age={21} />
    <Child ename="arun" age={23} />
    <Child ename="amrutha" age={29} />
    <Child ename="ali" age={27} /> */}
    <Cards imgSrc="https://www.pngwing.com/en/free-png-qboox" imgAlt="Card 1" title="CompTIA" description="Networking,Cybersecurity,Cloud" />
    </>
    
  }
}
export default App 