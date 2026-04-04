// import { Image } from "primereact/image";
import 'primeicons/primeicons.css';
import React from "react";
import './Header.scss';

const Header: React.FC = () => {
    return (
        <>
        <div className="my-profile-header">
            <img className="my-pic" src="images/MOUSAM_PIC.jpg" alt="Image" width="150"/>
            <h2 className="my-profile-name">MousamKumar Jha</h2>
            <div className="address-position">
                <div className="user-information-content">
                    <span className="label">
                        <i className="pi pi-phone" style={{ color: 'slateblue' }}></i>
                    </span>
                    <span className='value'>8981022553</span>
                </div>
                <div className="user-information-content">
                    <span className="label">
                        <i className="pi pi-at" style={{ color: 'slateblue' }}></i>
                    </span>
                    <span className='value'>mousamjha8@gmail.com</span>
                </div>
                <div className="user-information-content">
                    <span className="label">
                        <i className="pi pi-linkedin" style={{ color: 'slateblue' }}></i>
                    </span>
                    <span className='value'>https://linkedin.com/in/mousam-jha/</span>
                </div>
                <div className="user-information-content">
                    <span className="label">
                        <i className="pi pi-map-marker" style={{ color: 'slateblue' }}></i>
                    </span>
                    <span className='value'>Nagpur, Maharashtra, 440023</span>
                </div>
            </div>
        </div>
        </>
    )
}

export default Header;