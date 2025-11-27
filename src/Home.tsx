import React from 'react'
import { Navbar } from "./Components/ui/Navbar";
import { Footer } from './Components/ui/Footer';
import '@/styles/ui.css'
import { Carousel } from './Components/ui/Carousel';
import { Card } from './Components/ui/Card';
import { VideoHero } from './media/videoHero';
import { VariablesOps } from './modules/VariablesOps';
import { DecisionDemo } from './modules/DecisionDemo';
import { LoopsDemo } from './modules/LoopsDemo';
import ArithmeticOps from './modules/ArithmeticOps';

export function Home() {
    return (
        <div>

            <Navbar />
            <section id="home" className="container" style={{ paddingTop: 16 }}>
                <h2>Componentes y demos listos</h2>
                <p>Nabar, Footer, Logo, Favicon, Video, Formularios, Cards, Redes, Tablas, Carrusel + Variables/Desiciones/Ciclos/Aritmetica. </p>
            </section>

            <section className="container" style={{paddingTop:16, display: 'grid', gap:16}}>
                <VariablesOps />
                <DecisionDemo />
                <LoopsDemo />
                <ArithmeticOps />
            </section>

            <section id="carousel" className="container" style={{paddingTop:16}}>
                <h2>Carrusel</h2>
                <Carousel slides={[
                    {id:'si', content: <strong>Slide 1 - Hola</strong> }, 
                    {id:'s2', content: <strong>Slide 2 -React + TS</strong> }, 
                    {id:'s3', content: <strong>Slide 3 - Componentizado</strong> },
                ]}/>
            </section>

            <VideoHero />

            <section id="cards" className="container" style={{paddingTop:16}}>
                <h2> Cards </h2>
                <div className="cards">
                    <Card title="Rendimiento" description="Vite + HMR + DX rápida" cta="Ver más"/>
                    <Card title="Tipado fuerte" description="TypeScript estricto para menos bugs" cta="Ver más"/>
                    <Card title="UI limpia" description="Componentes reutilizables y accesibles" cta="Ver más"/>
                </div>
        </section>
        <Footer/>
    </div>
    )
}