import React, { useState } from 'react';
import imgbanner from '../img/bannerauto.png';

const Banner = () => {  
    return(
        <>
        <section className="hero" id="inicio">
            <img src={imgbanner} alt="Portada de Repuesto Automotriz"/>
            <div className="hero-text">
                <h2>Repuesto Automotriz Nestor Gomez V.</h2>
                <p>Aqui tendras las mejores marcas para tu auto, camioneta y camion.</p>
            </div>
        </section>
        </>
    );
};

export default Banner;