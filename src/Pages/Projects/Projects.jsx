import React from 'react'
import "./Projects.css";
import image from "/About.png";
import image1 from "/service-01.png"
import image2 from "/service-02.png"
import image3 from "/service-03.png"
import image4 from "/service-04.png"
import image5 from "/fancy-image-03.png"
import image6 from "/about-3.png"

function Projects() {
  return (
    <>
    <div className="projects-parent">
<img src={image} alt="" />
<h2>Projects</h2>
    </div>
    <div className="projects-parent1">
      
       <div className="project-child">
        <img src={image1} alt="" />
        <h2>Easy <br />harvesting</h2>
      </div>
       <div className="project-child">
        <img src={image2} alt="" />
        <h2>Agriculture <br />Farming </h2>
      </div>
       <div className="project-child">
        <img src={image3} alt="" />
        
          <h2>Natural <br />Foods</h2>
      </div>
       <div className="project-child">
        <img src={image4} alt="" />
        <h2>Organic <br />Fertilizers</h2>
      </div>

       <div className="project-child">
        <img src={image5} alt="" />
      <h2>Ecological <br />Farming</h2>
      </div>

       <div className="project-child">
        <img src={image6} alt="" />
        <h2>Healthy <br />Living</h2>
      </div>
    </div>
    
    </>
  )
}

export default Projects