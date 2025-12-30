import { Component } from "react";
class Child extends Component {
    constructor(props){
        super(props) 
    }
    render() {
        console.log(this.props);
      return (
        <div>
            <p>my name is {this.props.ename} age is {this.props.age}</p>
        </div>
      );
    }
}

export default Child;
