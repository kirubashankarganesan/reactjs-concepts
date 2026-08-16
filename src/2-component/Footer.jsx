import React from "react";


let user={id:1,name:"kiruba"}
let {id,name}=user
// destructure
class Footer extends React.Component {
    render(){
        console.log(this.props);
       
        return(
            <>
            <h2>Footer {this.props.user} </h2>
            </>
        )
    }
}

export default Footer;