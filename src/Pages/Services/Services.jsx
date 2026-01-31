import React from 'react'
import "./Services.css";
import Image from "/About.png";
import Image1 from "/service-01.png";
import Image2 from "/service-02.png";
import Image3 from "/service-03.png";
import Image4 from "/service-04.png";
import Image5 from "/Vector-2.png";
import Image6 from "/Vector-3.png";
import Image7 from "/Vector-4.png";
import Image8 from "/Vector-5.png";
import Image9 from "/partner-01.png";
import Image10 from "/partner-02.png";
import Image11 from "/partner-03.png";
import Image12 from "/partner-04.png";
import Image13 from "/partner-05.png";
import Image14 from "/service-02.png";
import Image15 from "/service-03.png";
import Image16 from "/service-04.png";
import Image17 from "/Vector (5).png"; 
import Image18 from "/Vector (6).png"; 
import Image19 from "/Vector (7).png"; 
import Image20 from "/fancy-image-03.png";
import Image21 from "/farm-green.png";


function Services() {
  return (
    <>
    <div className="Services-home">
      <img src={Image} alt="" />
      <h1>Services Page</h1>
    </div>

<div className="Services-home1">
  <div className="services">
<img src={Image1} alt="" />
<div className="mini-box1">
 <h2> Agriculture <br />Products</h2>
 <img src={Image5} alt="" />
</div>
 <button>Read More</button>
  </div>




   <div className="services">
<img src={Image2} alt="" />
<div className="mini-box1">
 <h2>Orgnic <br />Products</h2>
  <img src={Image6} alt="" />
</div>
 <button>Read More</button>
  </div>


   <div className="services">
<img src={Image3} alt="" />
<div className="mini-box1">
 <h2>Fresh <br />Vagrtables</h2>
  <img src={Image7} alt="" />
</div>
<button>Read More</button>
  </div>

   <div className="services">
<img src={Image4} alt="" />

<div className="mini-box1">
  <h2>Dary <br />Produvts</h2>
   <img src={Image8} alt="" />
</div>
<button>Read More</button>
  </div>
</div>

<div className="services1">
  <div className="services-box1">
<img src={Image9} alt="" />
  </div>
   <div className="services-box1">
    <img src={Image10} alt="" />
  </div>
   <div className="services-box1">
    <img src={Image11} alt="" />
  </div>
   <div className="services-box1">
  <img src={Image12} alt="" />
  </div>
   <div className="services-box1">
    <img src={Image13} alt="" />
  </div>
</div>
    
    <div className="services2">
       <iframe src="https://www.youtube.com/embed/3LpaOw4C0bE" frameborder="0" height={"500px"} width={"100%"}></iframe>
        
        <h2>Agriculture <br /> Matters to the <br /> Future of <br /> Developmnet </h2>
<h3>Watch our video</h3>
        {/* <h3> Agriculture is the backbone of <br />  India’s economy. More than half <br />  of India’s population is directly or <br /> indirectly dependent on <br /> agriculture for their livelihood. <br /> The sector contributes around <br /> 17-18% to the country’s GDP. <br />  With such a significant role in <br /> the economy, it is essential to <br /> focus on the development and <br /> growth of agriculture in India. </h3> */}

    </div>

    <div className="services3">
      
      <div className="services-box2">
        <h2>Quality Standards</h2>
<img src={Image14} alt="" />
      </div>

        <div className="services-box2">
          <h2>Orgnic Farming </h2>
        <img src={Image15} alt="" />
      </div>

        <div className="services-box2">
            <h2>Agriculture Products</h2>
        <img src={Image16} alt="" />
      </div>
    </div>
<div className="services4">
  <div className="services-box3">
<img src={Image20} alt="" />
  </div>

   <div className="services-box3">
    <h2>What We Do</h2>

<h1>Healthy Food For good <br />
Growth</h1>

<p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
   Quibusdam repellat eos sapiente maiores blanditiis facere.
    Laudantium nihil quidem sint quam.
</p>

<p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
   Quibusdam repellat eos sapiente maiores bland
</p>

 <div className="child-div1">
<img src={Image17} alt="" />
<h3>Harvesting</h3>
 </div>

  <div className="child-div2">
<img src={Image18} alt="" />
<h3>Maintenace</h3>
 </div>
  <div className="child-div3">
<img src={Image19} alt="" />
<h3>Feccing</h3>
 </div>
  </div>  

</div>
    
    <div className="services-box4">
      <img src={Image21} alt="" />
       <h2>Agriculture market leaders</h2>  
       <h1>We're popular in agriculture market globally</h1>
       <button>Discover More </button>
    </div>
    
    </>
  )
}

export default Services