import React from 'react';

const Contact = () => {
  return (
    <section className="container py-5">
      <div className="row text-center">
        <div className="col-12">
          <h2>Contact Us</h2>
          <p className="lead">
            We would love to hear from you! Whether you have a question, feedback, or just want to say hello, feel free to reach out.
          </p>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <form>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
              <input type="text" className="form-control" id="name" placeholder="Enter your name" required />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">
                Your Message
              </label>
              <textarea className="form-control" id="message" rows="4" placeholder="Write your message here" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Submit</button>
          </form>
        </div>

        <div className="col-md-6">
          <h4>Our Office</h4>
          <p>
            <strong>Address:</strong> 1234 Street Name, City, Country
          </p>
          <p>
            <strong>Phone:</strong> +123 456 7890
          </p>
          <p>
            <strong>Email:</strong> info@yourcompany.com
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
