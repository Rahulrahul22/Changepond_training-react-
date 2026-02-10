import React from 'react'
import { Link } from 'react-router-dom';
import MyImagesComp from '../components/MyImageComp';

const NavComp = () => {
    return (
        <div>
            <Link to="myimages" className='btn btn-primary btn-sm'>My Images</Link>{" "}
            <Link to="Hooks" className='btn btn-dark btn-sm'>HooksComp</Link>{" "}
            <Link to="Formval" className='btn btn-info btn-sm'>FormValComp</Link>{" "}
            <Link to="Toggle" className='btn btn-primary btn-sm'>ToggleImage</Link>{" "}
            <Link to="mycss" className='btn btn-success btn-sm'>My CSS</Link>{" "}
            <Link to="productdetails" className='btn btn-danger btn-sm'>Products</Link>{" "}
            <Link to="datalist" className='btn btn-warning btn-sm'>Datalist</Link>{" "}



        </div>
    )
}

export default NavComp
