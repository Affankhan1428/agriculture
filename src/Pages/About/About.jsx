import React from 'react'
import "./About.css";
import Image from "/About.png";
import Image1 from "/tector.png";
import Image2 from "/about-02.png";
import Image3 from "/avatar-04.webp.png";
import Image4 from "/avatar-05.webp.png";
import Image5 from "/about-1.png";
import Image6 from "/about-3.png";
import Image7 from "/Vector-8.png";



function About() {
  return (
    <div>
      <div className="about-home">
        <img src={Image} alt="" />
        <h2>About</h2>
      </div>
      <div className="about-home1">
        <div className="home1">
          <div className="child"></div>
          <img src={Image1} alt="" />
          <img className='img2' src={Image2} alt="" />
        </div>
        <div className="home1">
          <h2>Get To know us </h2>
          <h1>The Best Agriculture   <br />Market </h1>

          <h2 className='ther'>There are many variation of passa of lorem available,but <br />
            the majority have suffered aliteration </h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br />
            Ad doloribus ipsam aperiam repellendus ea officia <br />beatae animi vitae!</p>
          <h4>✓ suspe ndisse suscipit sagittis loe </h4>
          <h4>✓ Entum estibulum disgnissim posure</h4>
          <h4>✓ Lorem ipsum dolor sit amet consectetur. </h4>
          <button>Discover More</button>
        </div>
      </div>
      <div className="about-home2">
        <iframe src="https://www.youtube.com/embed/7cEStg9OA2Q" frameborder="0" height={"500px"} width={"100%"}></iframe>
        <h2>ECO-Friendly Prodution Can <br /> be Made From Scratch
        </h2>
      </div>

      <div className="about-home3">
        <div className="child1">
          <p>Agriculture Products</p>
        </div>
        <div className="child1">
          <p>Projexts  Compeleted</p>
        </div>
        <div className="child1">
          <p>Satisfied Clients</p>
        </div>
        <div className="child1">
          <p>Experts Farmers</p>
        </div>

      </div>

      <div className="about-home4">
        <h2>Our Testimonials</h2>
        <h1>What They  Say</h1>
      </div>
      <div className="about-home5">
        <div className="child2">
          <img src={Image3} alt="" />
          <p>Lorem ipsum dolor sit amet consec <br />
          tetur adipisicing elit. Quaerat soluta <br />   
           provident optio id tempora repellat <br /> expedita sint earum s.</p>

          <h3>Jone Doe</h3>
          <p className='cust'>Customer</p>
          <div className="mini"></div>
        </div>
        <div className="child2">
          <img src={Image4} alt="" />
          <p>Lorem ipsum dolor sit amet consec <br />
          tetur adipisicing elit. Quaerat soluta <br />   
           provident optio id tempora repellat <br /> expedita sint earum s.</p>

          <h3>Sarah Albert</h3>
          <p className='cust'>Customer</p>
          <div className="mini"></div>
        </div>
      </div>
      <div className="about-home6">
         <h2>Team Members</h2>
        <h1>Meet Our Farmers</h1>
      </div>

<div className="about-home7">
  <div className="child3">
<img src={Image5} alt="" />
<div className="mini1">
  <h2>Jessica Brown</h2>
  <p>Farmer</p>
<img src={Image7} alt="" />
</div>
  </div>
  <div className="child3">
    <img src={Image6} alt="" />
    <div className="mini1">
  <h2>Jessica Brown</h2>
  <p>Farmer</p>
<img src={Image7} alt="" />
</div>
  </div>
  <div className="child3">
     <img src={Image} alt="" />
     <div className="mini1">
  <h2>Jessica Brown</h2>
  <p>Farmer</p>
<img src={Image7} alt="" />
</div>
  </div>
</div>

    </div>
  )
}

export default About