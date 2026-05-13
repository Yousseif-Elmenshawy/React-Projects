import '../App.scss'
import assets from '../assets/photopower.jpg'

export default function about(){
    return(
        <>
        <section className="about">
            <div className="about-content">
                <div className="about-content-right reveal reveal--left">
                    <img src={assets} alt="about-img" />
                </div>
                <div className="about-content-left reveal reveal--right">
                    <h1>All-new technology</h1>
                    <br />
                    <p>News write-ups offer a great way to let clients know about new products and services, events, awards, and more. News write-ups offer a great way to let clients know about new products and services, events, awards, and more.</p>
                </div>
            </div>
        </section>
        </>
    )
}
