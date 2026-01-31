import React from 'react'
import "./News.css";
import newsImage from "/About.png";
import Image1 from "/news-06.png";
import { IoIosContact } from "react-icons/io"
import { FaComment } from "react-icons/fa"



function News() {
  return (
    <>
      <div className="news-parent">
        <img src={newsImage} alt="" />
        <h2>Our Blog</h2>
      </div>

      <div className="news-parent1">
        <div className="news-child">

          <div className="new-chlid">
            <img src={Image1} alt="" />
            <button>05 july 2023</button>
            <p> kevin martin </p>
            <IoIosContact className='icon' />
            <p className="comm">1 Comments</p>
            <FaComment className='icon1' /> 

            <h2>Bringing Food Production Back To Cities</h2>
            <p className=''>Loremipsum dolor sitamet, consectetur adipiscing elit, <br />
             sed do eiusmod tempor incididunt ut labore et dolore magna <br />
             aliqua. Ut enim ad minim veniam, quis nostrud exercitation <br />
             ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          </div>
        </div>
        <div className="news-child">

        </div>
      </div>

    </>
  )
}

export default News 