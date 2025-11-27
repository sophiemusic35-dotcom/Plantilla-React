import React from 'react'
import '@/styles/ui.css'

type Props = {src?: string; poster?: string; title?: string; subtitle?: string}
export function VideoHero ({src='https://youtu.be/4YQzzmtHUFQ?si=Ns1e5gHSGD0UImG-', poster, title='Aprende React TS', subtitle = 'Vite Estado Hooks UI'}: Props) {
    return (
        <section id="video" className="container" style={{display:'grid', gap: 12, paddingTop: 16}}>
            <h2 style={{margin:0}}>{title}</h2>
            <p style={{marginTop: 0, color: '#667280'}}>(subtitle)</p>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/4YQzzmtHUFQ?si=UoAeE7HE7BQ0kA6w" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </section>
    )
}