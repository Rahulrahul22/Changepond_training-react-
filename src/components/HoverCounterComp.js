import React, { Component } from 'react'
import HOCComp from './HOCComp'
class HoverCounterComp extends Component {
    render() {
        return (
            <div>
                <h2>this is the hover counter component</h2>
                <p>Counter:<strong>{this.props.count}</strong></p>
                <h2 onMouseOver={()=>this.props.updateState()}>Hover mouse On Me</h2>

            </div>
        )
    }
}

export default HOCComp(HoverCounterComp) 
