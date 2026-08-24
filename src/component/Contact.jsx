<<<<<<< HEAD
function Contact()
{
    return(
        <>
        This is contact us page!!
        </>
    );
}
export default Contact
=======
function Contact() {
  return (
    <div className="Contact">
      <h2>Contact Us</h2>

      <form>

        <p>Name</p>
        <input type="text" placeholder="Enter Your Name" />

        <p>Email</p>
        <input type="email" placeholder="Enter Your Email" />

        <p>Phone Number</p>
        <input type="text" placeholder="Enter Your Phone Number" />

        <p>Address</p>
        <textarea placeholder="Enter Your Address"></textarea>

        <p>Message</p>
        <textarea placeholder="Enter Your Message"></textarea>

        <br />
        <button type="submit">Send Message</button>

      </form>
    </div>
  );
}

export default Contact;
>>>>>>> 1dff314f6f64466d8f518de90b60ed1846845342
