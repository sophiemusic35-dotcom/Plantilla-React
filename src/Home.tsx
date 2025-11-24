import React from 'react'
import { Navbar } from "./Components/ui/Navbar";
import { Footer } from './Components/ui/Footer';
import '@/styles/ui.css'

export function Home() {
    return (
        <div>

            <Navbar />
            <section id="home" className="container" style={{ paddingTop: 16 }}>
                <h2>Componentes y demos listos</h2>
                <p>Nabar, Footer, Logo, Favicon, Video, Formularios, Cards, Redes, Tablas, Carrusel + Variables/Desiciones/Ciclos/Aritmetica. </p>
            </section>

            <Footer/>

        </div>
    )
}