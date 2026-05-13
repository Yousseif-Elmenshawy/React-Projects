import "../App.scss";
import assets from "../assets/fix.jpg";

export default function Contact() {
  return (
    <>
      <section className="about">
        <div className="about-content">
          <div className="about-content-right reveal reveal--left">
            <img src={assets} alt="about-img" />
          </div>
          <div className="about-content-left reveal reveal--right">
            <div className="contact-content">
              <h1>Expert Support</h1>
              <br />
              <p>
                Faulty phone battery? Slow laptop? We have in-house tech experts
                who can assist you. <br /> <br /> Visit us in stores!
              </p>
            </div>
            <div className="contact-content" style={{ marginTop: "5rem" }}>
              <h1>Our Locations</h1>
              <br />
              <p>
                123 Anywhere St. <br /> Any City, State, Any Country <br /> (123) 456 7890
              </p>
              <p>
                123 Anywhere St. <br /> Any City, State, Any Country <br /> (123) 456 7890
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
