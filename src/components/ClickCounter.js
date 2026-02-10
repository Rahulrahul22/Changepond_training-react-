import React, { Component } from 'react'
import HOCComp from './HOCComp'

export class ClickCounter extends Component {
    render() {
        return (
            <div>
                <h2>This is click counter</h2>
                <p>Counter : <strong>{this.props.count}</strong></p>
                <button type='button' onClick={()=>this.props.updateState()}>click button</button>
            </div>
        )
    }
}

export default HOCComp(ClickCounter)
