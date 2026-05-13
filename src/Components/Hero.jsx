import '../App.scss'
import assets from '../assets/another one.png'

export default function hero(){
    return(
        <>
        <section className="hero">
            <nav className="hero-nav">
                <h1>Westmire wired</h1>
            </nav>

            <div className='Hero-content'>
                <div className="Hero-content-left">
                    <h1>The Westmire <br /> A56 Headset</h1>
                    <div className="hero-btn">
                        <button className='btn-primary'>Buy Now</button>
                        <button className='btn-secondary'>Shop All</button>
                    </div>
                </div>
                <div className="Hero-content-right">
                    <img src={assets} alt="hero-img" />
                </div>
            </div>
        </section>
        </>
    )
}