import Slider from "react-slick";

import { IoIosArrowDroprightCircle } from "react-icons/io";
import { IoIosArrowDropleftCircle } from "react-icons/io";
import { useState } from "react";
import { SlickProps } from "../../utils/props/components/Slick";

function SampleNextArrow(props: any) {
  const { onClick, customNextArrowStyle } = props;

  const NextArrowStyle = {
    position: "absolute",
    top: "50%",
    right: 0,
    color: "#334239",
  };

  return (
    <button
      className="slick-container-button"
      style={{ ...NextArrowStyle, ...customNextArrowStyle }}
      onClick={onClick}
    >
      <IoIosArrowDroprightCircle size={30} />
    </button>
  );
}

function SamplePrevArrow(props: any) {
  const { onClick, customPrevArrowStyle } = props;

  const PrevArrowStyle = {
    position: "absolute",
    top: "50%",
    left: 0,
    color: "#334239",
    zIndex: 10,
  };

  return (
    <button
      className="slick-container-button"
      style={{ ...PrevArrowStyle, ...customPrevArrowStyle }}
      onClick={onClick}
    >
      <IoIosArrowDropleftCircle size={30} />
    </button>
  );
}

const Slick = ({ setDot, setArrow, swipe, children }: SlickProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 3000,
    autoplaySpeed: 3000,
    appendDots: (dots: any) => (
      <div>
        <ul style={{ margin: "0px" }}> {dots}</ul>
      </div>
    ),
    customPaging: (i: any) => (
      <div
        style={{
          width: "10px",
          height: "10px",
          color: i === currentSlide ? "#fff" : "#334239",
          border: "2px #334239 solid",
          borderRadius: "15px",
          background: i === currentSlide ? "#334239" : "none",
          padding: "2px",
        }}
      ></div>
    ),
    beforeChange: (current: any, next: any) => {
      if (current) {
      }
      setCurrentSlide(next);
    },
  };
  return (
    <div className="slick-container">
      <Slider
        {...settings}
        dots={setDot ? true : false}
        arrows={setArrow}
        swipe={swipe}
        nextArrow={<SampleNextArrow />}
        prevArrow={<SamplePrevArrow />}
      >
        {children}
      </Slider>
    </div>
  );
};

export default Slick;
