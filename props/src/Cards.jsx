import { Component } from "react";
class Cards extends Component {
    constructor(props){
        super(props) 
    }
    render() {
        console.log(this.props);
      return (
        <div>
            <img src="{this.props.imgSrc}" alt="{this.props.imgAlt}" style={{width:"100px"}} />
            <h1>{this.props.title}</h1>
            <p>{this.props.description}</p>
        </div>
      )
    }
}

export default Cards;
