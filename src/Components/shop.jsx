import '../App.scss'
import phone from '../assets/products1.jpg'
import labtop from '../assets/labtop.jpg'
import Headphone from '../assets/products3.jpg'

const cardData = [
    {
        img: phone,
        title: 'Phone and accessories',
        description: 'High class, high quality phones at affordable prices'
    },
    {
        img: labtop,
        title: 'Computer Equipment',
        description: 'All your desktop or laptop needs made available'
    },
    {
        img: Headphone,
        title: 'Miscellaneous items',
        description: "We've got more stuff to meet your techie needs"
    }
]

export default function shop(){
    return(
        <>
        <section className="shop">
            <h1 className='shop-title reveal'>Shop by category</h1>
            <div className="shop-content">
                {cardData.map((card, index) => (
                    <div className={`shop-card reveal reveal--scale reveal-delay-${index + 1}`} key={index}>
                        <img src={card.img} alt={card.title} />
                        <h3>{card.title}</h3>
                        <p>{card.description}</p>
                    </div>
                ))}
            </div>
        </section>
        </>
    )
}