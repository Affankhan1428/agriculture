import React from "react";
import "./Home.css"
import Image from "/farming.png"
import Image1 from "/Image1.png"
import Image2 from "/Image2.png"
import Image3 from "/image3.png"
import Vector from "/Vector.png"
import Vector1 from "/Vector 1.png"
import { IoIosContact } from "react-icons/io"
import { FaComment } from "react-icons/fa"

function Home() {
  return (
    <div>
      <section
        className="home"
        style={{ backgroundImage: `url(${Image})` }}
      >

        <div className="home-overlay"></div>

        <div className="pergrap">
          <p className="top-text">WELCOME TO AGRIOS FARMING</p>

          <h1>
            Agriculture <br />
            <span>Eco Farming</span>
          </h1>

          <p className="lor">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            <br />
            Atque voluptas obcaecati aperiam minima.
          </p>

          <button className="home-btn">Discover More</button>
        </div>


      </section>
      <div className="mini-boxes">
        <div className="mini-box">
          <h2>Feature 01</h2>
          <h3>  We're using <br />
            new technology</h3>
          <img src={Image1} alt="" />
        </div>
        <div className="mini-box">
          <h2>Feature 02 </h2>
          <h3>Good in Smart<br />
            orgainc Services</h3>
          <img src={Image2} alt="" />
        </div>

        <div className="mini-box">
          <h2>Feature 03</h2>
          <h3>  Reforming <br />
            in the Systeems</h3>
          <img src={Image3} alt="" />
        </div>
      </div>

      <div className="mini-boxes2">
        <div className="mini-box2">
          <img src={Image1} alt="big" className="big-img" />
          <img src={Image} alt="small" className="small-img" />
        </div>


        <div className="mini-box2">
          <h3>Our introduction </h3>
          <h1>Agriculture & Organic <br />Product Farm</h1>
          <h2>Agrios is the largest global organic  Farm</h2>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repellat,
            consequuntur maxime itaque natus quo laudantium nesciunt. Et ducimus
          </p>

          <div className="set">
            <img src={Vector} alt="" />
            <h2>Grwing fruits <br /> vagetables</h2>
          </div>

          <div className="set1">
            <img src={Vector1} alt="" />
            <h2>Tips for ripening <br />your fruits</h2>
          </div>
          <p>✓ Lorem ipsum dolor sit amet consectetur adipi ?</p>
          <p>✓ Lorem ipsum dolor sit amet consectetur adipisicing.</p>
          <button className="mini-box2-btn">Read More</button>

        </div>
      </div>

      <div className="mini-boxes3">
        <h2>our Services</h2>
        <h1>What we offer</h1>
      </div>

      <div className="mini-boxes4">

        <div className="mini-box3">
          <img src={Image1} alt="" />
          <div className="mini-set1">
            <button>Read More</button>
            <div className="immg">
              <img src={Image1} alt="" />
            </div>
            <h2>Agriculture <br />Products</h2>

          </div>
        </div>
        <div className="mini-box3">
          <img src={Image2} alt="" />
          <div className="mini-set1">
            <div className="immg">
              <img src={Image1} alt="" />
            </div>
            <h2>Organic <br />Products</h2>
          </div>
        </div>
        <div className="mini-box3">
          <img src={Image3} alt="" />
          <div className="mini-set1">
            <button>Read More</button>
            <div className="immg">
              <img src={Image1} alt="" />
            </div>
            <h2>Fresh  <br /> Vagetables</h2>
          </div>
        </div>
        <div className="mini-box3">
          <img src={Image1} alt="" />
          <div className="mini-set1">
            <button>Read More</button>
            <div className="immg">
              <img src={Image1} alt="" />
            </div>
            <h2>Dariy <br />Products </h2>
          </div>
        </div>
      </div>

      <div className="mini-boxes5">
        <iframe src="https://www.youtube.com/embed/3LpaOw4C0bE" frameborder="0" height={"500px"} width={"100%"}></iframe>

        <h2>Agriculture Matters to the <br /> Future of Developmnet </h2>
      </div>

      <div className="mini-boxes6">
        <h3>Recently Completred</h3>

        <h1>Explore Projects </h1>
      </div>


      <div className="mini-boxes7">
        <div className="mini-set2">
          <h2>Easy <br />
            Harvesting</h2>
          <img src={Image1} alt="" />

        </div>

        <div className="mini-set2">
          <h2>Agriculture <br />
            Farming</h2>
          <img src={Image1} alt="" />
        </div>

        <div className="mini-set2">
          <h2>Easy <br />
            Harvesting</h2>
          <img src={Image1} alt="" />
        </div>

        <div className="mini-set2">
          <h2>Organic <br />
            Solution</h2>
          <img src={Image1} alt="" />
        </div>

      </div>


      <div className="mini-boxes8">
        <div className="mini-set3">
          <h2>Our Testimoials</h2>
          <h1>What they're <br />Talking About <br />
            Agrios</h1>
          <p>Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Incidunt impedit sed
            molestiae. A vero harum ipsa expedita,
            possimus deserunt quibusdam.</p>
          <button>View All Testimonials</button>
        </div>
        <div className="mini-set3">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Aperiam <br /> nobis voluptatibus doloribus repellat est expedita
            eos <br />consequuntur qui  placeat nam omnis, perferendis
            veniam.</p>

          <h3>Bonnie Tolbert</h3>
          <span>⭐⭐⭐⭐</span>
        </div>
      </div>

      <div className="mini-boxes9">
        <div className="mini-set4">
          <img src={Image2} alt="" />

        </div>
        <div className="mini-set4">
          <h2>Our Farm Benefits</h2>

          <h1>
            Why Choose Agrios <br /> Market
          </h1>

          <p className="intro">
            There are many variations of passages of <br /> available but the
            majority have suffered a <br /> injected
            humor or random word which .
          </p>

          <div className="benefit-row">
            <span className="check green">✓</span>
            <div>
              <h3>Quality Organic Food</h3>
              <p>
                There are variation You need to be sure there is
                anything hidden in the middle of text.
              </p>
            </div>
          </div>

          <div className="benefit-row">
            <span className="check green">✓</span>
            <div>
              <h3>Professional Farmers</h3>
              <p>
                There are variation You need to be sure there is
                anything hidden in the middle of text.
              </p>
            </div>
          </div>

          <div className="benefit-row">
            <span className="check yellow">✓</span>
            <div>
              <h3>Quality Products</h3>
              <p>
                There are variation You need to be sure there is
                anything hidden in the middle of text.
              </p>
            </div>
          </div>

          <button>Discover More</button>
        </div>

      </div>

      <div className="mini-boxes10">
        <h2>From the blog</h2>
        <h1>News& Articales</h1>
      </div>
      <div className="mini-boxes11">
        <div className="mini-set5">
          <img src={Image2} alt="" />
          <button>1 june 2007</button>
          <p><IoIosContact /> kevin martin </p>
          <p className="comm"><FaComment /> 1 Comments</p>
          <h2>Bringing Food <br />Production Back To <br />Cities
          </h2>

        </div>

        <div className="mini-set5">
          <img src={Image3} alt="" />
          <button>1 june 2007</button>
          <p><IoIosContact /> kevin martin </p>
          <p className="comm"><FaComment /> 0 Comments</p>
          <h2>The Future of <br />Farming, Smart <br />Irrigation Solutions</h2>
        </div>

        <div className="mini-set5">
          <img src={Image1} alt="" />
          <button>1 june 2007</button>
          <p><IoIosContact /> kevin martin </p>
          <p className="comm"><FaComment />  3 Comments</p>
          <h2>Agronomy Anf <br />Relation to other <br />Scinces </h2>
        </div>

      </div>
    </div>
  );
}

export default Home


