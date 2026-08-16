import React from "react";
import "./style.css";

let user={id:1,name:"kiruba"}
let {id,name}=user
// destructure
class Footer_style extends React.Component {
    render(props){
        console.log(this.props);
        var a=this.props
        return(
            <>
            <h2>Footer </h2>
            </>
        )
    }
}

export default Footer_style;