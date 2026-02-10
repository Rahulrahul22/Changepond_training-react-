import React, {Component} from 'react';
import constantfile from '../shared/constant/constantfile';

class ChangeImageComp extends Component{
    constructor(){
        super();
        this.state={
            show:constantfile.dog,name:"Dog"
        };
    }
    
    // Handler 1
    Car1=()=>{
        this.setState({
            show: constantfile.spiderman,
            name: "Spiderman"
        });
    }

    // Handler 2 - Added this to fix the error

    
    render(){
        return (
            <div>
                <h1>This is Changing Images </h1>
                <div style={{ textAlign: 'center' }}>
                    <h2>{this.state.name}</h2>
                    <img
                        src={this.state.show}
                        alt={this.state.name}
                        style={{ width: 300, height: 'auto', display: 'block', margin: '0 auto' }}
                    />
                    <div style={{ marginTop: 20 }}>
                        <button onClick={this.Car1}>Spiderman</button>
                        
                        
                    </div>
                </div>
            </div>
        )
    }
} // Properly closed the class component here

export default ChangeImageComp;