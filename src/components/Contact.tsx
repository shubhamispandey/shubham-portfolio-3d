import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:shubhampandey5714@gmail.com" data-cursor="disable">
                shubhampandey5714@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>+91-9324852872</p>
            <h4>Education</h4>
            <p>B.Tech in Computer Science, IIIT Kottayam</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/shubhamispandey"
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/shubham-pandey-5172281b2/"
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="https://twitter.com/shubham_057"
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="disable"
              className="contact-social"
            >
              Twitter <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/shubhamispandey"
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Shubham Pandey</span>
            </h2>
            <h5>
              <MdCopyright /> 2025
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
