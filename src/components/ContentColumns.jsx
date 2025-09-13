import React from 'react';
import videoSource from '../intro-video.mp4';

const  ContentColumns = () => {
    return (
        <section className="content-columns" id="catalogo">
            <div className="video-container">
                <h4>Descubre lo Último en Repuestos para tu Vehiculo</h4>
                <video controls muted loop>
                    <source src={videoSource} type="video/mp4" />
                    Tu navegador no soporta la etiqueta de video.
                </video>
            </div>
            <div className="category-menu">
                <h4> Categoría</h4>
                <ul>
                    <li><a href="#llantas-repuesto">Llantas</a></li>
                    <li><a href="#bateria-repuesto">Bateria</a></li>
                    <li><a href="#filtros-repuesto">Filtros</a></li>
                    <li><a href="#aros-repuesto">Aros</a></li>
                    <li><a href="#faros-repuesto">Faros</a></li>
                    <li><a href="#neblineros-repuesto">Neblineros</a></li>
                </ul>
            </div>
        </section>
    );
};

export default ContentColumns;