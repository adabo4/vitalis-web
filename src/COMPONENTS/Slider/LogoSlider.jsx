import Slider from "react-slick";
import './slider.css';
import "slick-carousel/slick/slick-theme.css";
import dataSlider from "./dataSlider"
import { HiMiniArrowSmallRight } from "react-icons/hi2";
import { HiMiniArrowSmallLeft } from "react-icons/hi2";


function NextArrow(props) {
     const { className, style, onClick } = props;

     return (
          <button
               type="button"
               className={className}
               style={style}
               onClick={onClick}
               aria-label="Ďalšie logá"
          >
               <HiMiniArrowSmallRight ></HiMiniArrowSmallRight>
          </button>
     );
}

function PrevArrow(props) {
     const { className, style, onClick } = props;

     return (
          <button
               type="button"
               className={className}
               style={style}
               onClick={onClick}
               aria-label="Predchádzajúce logá"
          >
               <HiMiniArrowSmallLeft ></HiMiniArrowSmallLeft>
          </button>
     );
}

export const LogoSlider = () => {
     const settings = {
          slidesToShow: 6,
          slidesToScroll: 6,
          autoplay: true,
          autoplaySpeed: 4000,
          speed: 2000,
          infinite: true,
          arrows: false,
          customPaging: (i) => (
               <button type="button" aria-label={`Prejsť na skupinu značiek ${i + 1}`}>
                    {i + 1}
               </button>),
          dots: true,
          pauseOnHover: false,
          nextArrow: <NextArrow />,
          prevArrow: <PrevArrow />,
          responsive: [{
               breakpoint: 768,
               settings: {
                    slidesToShow: 4,
                    slidesToScroll: 4
               }
          },
          {
               breakpoint: 520,
               settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3


               }
          }]
     };

     return (
          <div className="logo-container" role="region"
               aria-roledescription="carousel"
               aria-label="Logá našich značiek">
               <Slider {...settings}>
                    {dataSlider.map(({ id, src, alt }) => (
                         <div key={id}>
                              <img className="img-fluid" src={src} alt={alt} loading="lazy" />
                         </div>
                    )
                    )}
               </Slider >
          </div>
     )
}