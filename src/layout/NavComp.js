import React from 'react'
import {Link} from 'react-router-dom';
import MyImagesComp from '../components/MyImageComp';

const NavComp = () => {
    return (
        <div>
            <Link to="myimages" className='btn btn-primary btn-sm'>My Images</Link>{" "}
           
            <Link to="mycss" className='btn btn-primary btn-sm'>My CSS</Link>{" "}
            <Link to="productdetails" className='btn btn-primary btn-sm'>Products</Link>{" "}
            <Link to="datalist" className='btn btn-primary btn-sm'>Datalist</Link>{" "}
            <Link to="Hooks" className='btn btn-primary btn-sm'>HooksComp</Link>

  
        </div>
    )
}

export default NavComp
