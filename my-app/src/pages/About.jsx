import React from 'react';

const About = () => {
  return (
    <section className="container py-5">
      <div className="row text-center">
        <div className="col-12">
          <h2>About Us</h2>
          <p className="lead">
            We are a passionate team dedicated to providing innovative solutions to meet your needs. Our expertise spans various industries, from technology to marketing, ensuring that we can offer tailored solutions that drive results.
          </p>
        </div>
      </div>

      <div className="row">
        <div className="col-md-4 text-center">
          <h3>Our Mission</h3>
          <p>
            Our mission is to empower businesses by providing them with the tools and resources they need to succeed in today's ever-evolving market. We are committed to helping you reach your full potential.
          </p>
        </div>

        <div className="col-md-4 text-center">
          <h3>Our Vision</h3>
          <p>
            We envision a world where businesses can thrive by leveraging cutting-edge technology and strategic insights. Our vision is to be a leader in delivering high-quality solutions to our clients.
          </p>
        </div>

        <div className="col-md-4 text-center">
          <h3>Our Values</h3>
          <p>
            Integrity, innovation, and customer satisfaction are at the heart of everything we do. We value long-term relationships with our clients and strive to provide them with exceptional service every step of the way.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
