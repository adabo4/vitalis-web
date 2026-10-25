import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import "lightgallery/css/lg-autoplay.css";
import "lightgallery/css/lg-share.css";
import "./leaflet.scss";
import { useEffect } from "react";
import { useRef } from "react";
import { useImages } from "../helpers/useImages";

// import plugins if you need
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";
import lgAutoplay from "lightgallery/plugins/autoplay";
import lgVideo from "lightgallery/plugins/video";
import lgShare from "lightgallery/plugins/share";
import LightGallery from "lightgallery/react/Lightgallery.es5";
import "./leafletpartner.css";
import { leafletQuery } from "../../lib/sanity";
import { urlFor } from "../../lib/image";

import ImageFlipbook from "../ImageFlipbook/ImageFlipbook";

export default function LeafletPartner({ openGallery }) {
  const galleryRef = useRef(null);

  const images = useImages(leafletQuery);

  const customStyle = {
    maxWidth: "250px",
    width: "200px",
    padding: "5px",
  };

  useEffect(() => {
    if (!openGallery || !galleryRef.current || images.length === 0) return;

    const timer = setTimeout(() => {
      galleryRef.current.openGallery(0);
    }, 100);

    return () => clearTimeout(timer);
  }, [openGallery, images]);
  return (
    // <section aria-labelledby="leaflet-heading">
    //   <h2 id="leaflet-heading" className="sr-only">
    //     Partnerský leták
    //   </h2>

    //   <div className="container-leaflet" id="letak">
    //     {images.length > 0 && (
    //       <LightGallery
    //         onInit={(ref) => (galleryRef.current = ref.instance)}
    //         speed={500}
    //         plugins={[lgThumbnail, lgZoom, lgShare, lgVideo, lgAutoplay]}
    //       >
    //         {images &&
    //           images.map((item, index) => {
    //             const imageUrl = urlFor(item).url();
    //             return (
    //               <a
    //                 key={item._key || index}
    //                 data-lg-size="1240-1750"
    //                 className="gallery-item"
    //                 href={imageUrl}
    //                 aria-label={`Otvoriť stranu letáku ${index + 1}`}
    //               >
    //                 <img
    //                   className="img-responsive"
    //                   src={imageUrl}
    //                   alt={`Strana ${index + 1}`}
    //                   style={customStyle}
    //                 />
    //               </a>
    //             );
    //           })}
    //       </LightGallery>
    //     )}
    //   </div>
    // </section>

    <section>
      <ImageFlipbook images={images}></ImageFlipbook>
    </section>
  );
}
