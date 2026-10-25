import { useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import imageUrlBuilder from "@sanity/image-url";

import { client } from "../../lib/sanity";

import "./ImageFlipbook.css";

const builder = imageUrlBuilder(client);

/* ========================================
   SANITY IMAGE URL
======================================== */

function urlFor(source, width, quality = 88) {
  return builder
    .image(source)
    .width(width)
    .format("webp")
    .quality(quality)
    .url();
}

export default function ImageFlipbook({ images = [] }) {
  const bookRef = useRef(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [zoom, setZoom] = useState(1);

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const [isDragging, setIsDragging] = useState(false);

  const [screenWidth, setScreenWidth] = useState(() => window.innerWidth);

  /* ========================================
     REFS
  ======================================== */

  const dragStart = useRef({
    x: 0,
    y: 0,
  });

  const pointers = useRef(new Map());

  const pinchStart = useRef({
    distance: 0,
    zoom: 1,
  });

  const swipeStart = useRef({
    x: 0,
    y: 0,
    time: 0,
  });

  /* ========================================
     RESPONSIVE
  ======================================== */

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isMobile = screenWidth < 600;

  const isTablet = screenWidth >= 600 && screenWidth < 1024;

  const maxZoom = isMobile ? 3 : 2.5;

  const pageWidth = isMobile ? 320 : isTablet ? 380 : 500;

  const pageHeight = isMobile ? 448 : isTablet ? 532 : 700;

  /* ========================================
     ZOOM POSITION
  ======================================== */

  const getZoomPosition = (page = currentPage) => {
    /*
      Mobile má jednu stranu,
      nepotrebujeme korekciu.
    */

    if (isMobile) {
      return {
        x: 0,
        y: 0,
      };
    }

    /*
      Prvá strana
    */

    if (page === 0) {
      return {
        x: -300,
        y: 100,
      };
    }

    /*
      Posledná strana
    */

    if (page === images.length - 1) {
      return {
        x: 150,
        y: 0,
      };
    }

    /*
      Bežná dvojstrana
    */

    return {
      x: 0,
      y: 0,
    };
  };

  /* ========================================
     DESKTOP / TOUCHPAD WHEEL ZOOM

     Normálny scroll = scroll stránky
     Ctrl + scroll = zoom letáku
  ======================================== */

  const handleWheel = (event) => {
    if (isMobile) return;

    /*
      Normálny wheel / touchpad
      nech scrolluje stránku.
    */

    if (!event.ctrlKey) return;

    /*
      Ctrl + wheel = zoom.
    */

    event.preventDefault();

    setZoom((prev) => {
      const step = 0.1;

      const nextZoom = event.deltaY < 0 ? prev + step : prev - step;

      const clampedZoom = Math.min(Math.max(nextZoom, 1), maxZoom);

      /*
        Začíname zoomovať.
      */

      if (prev === 1 && clampedZoom > 1) {
        setPosition(getZoomPosition());
      }

      /*
        Návrat na 100 %.
      */

      if (clampedZoom === 1) {
        setPosition({
          x: 0,
          y: 0,
        });
      }

      return Number(clampedZoom.toFixed(1));
    });
  };

  /* ========================================
     TOOLBAR ZOOM
  ======================================== */

  const zoomIn = () => {
    setZoom(maxZoom);

    setPosition(getZoomPosition());
  };

  const resetZoom = () => {
    setZoom(1);

    setPosition({
      x: 0,
      y: 0,
    });

    setIsDragging(false);

    pointers.current.clear();

    pinchStart.current = {
      distance: 0,
      zoom: 1,
    };
  };

  const zoomOut = () => {
    resetZoom();
  };

  const handleDoubleClick = () => {
    if (zoom > 1) {
      resetZoom();
    }
  };

  /* ========================================
     PINCH HELPERS
  ======================================== */

  const getPointerDistance = () => {
    const points = Array.from(pointers.current.values());

    if (points.length < 2) {
      return 0;
    }

    const [a, b] = points;

    return Math.hypot(b.x - a.x, b.y - a.y);
  };

  /* ========================================
     POINTER DOWN
  ======================================== */

  const handlePointerDown = (event) => {
    pointers.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });

    event.currentTarget.setPointerCapture(event.pointerId);

    /*
      DVA PRSTY
      = začiatok pinch zoomu
    */

    if (pointers.current.size === 2) {
      pinchStart.current = {
        distance: getPointerDistance(),

        zoom,
      };

      setIsDragging(false);

      return;
    }

    /*
      JEDEN PRST / MOUSE
    */

    if (pointers.current.size === 1) {
      /*
        Pri 100 % si uložíme
        začiatok swipe.
      */

      if (zoom === 1) {
        swipeStart.current = {
          x: event.clientX,
          y: event.clientY,
          time: Date.now(),
        };

        return;
      }

      /*
        Pri zoome začíname PAN.
      */

      setIsDragging(true);

      dragStart.current = {
        x: event.clientX - position.x,

        y: event.clientY - position.y,
      };
    }
  };

  /* ========================================
     POINTER MOVE
  ======================================== */

  const handlePointerMove = (event) => {
    if (!pointers.current.has(event.pointerId)) {
      return;
    }

    pointers.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });

    /*
      PINCH ZOOM
    */

    if (pointers.current.size === 2) {
      const distance = getPointerDistance();

      if (!pinchStart.current.distance) {
        return;
      }

      const ratio = distance / pinchStart.current.distance;

      let nextZoom = pinchStart.current.zoom * ratio;

      nextZoom = Math.min(Math.max(nextZoom, 1), maxZoom);

      /*
        Práve začíname zoomovať.
      */

      if (zoom === 1 && nextZoom > 1) {
        setPosition(getZoomPosition());
      }

      /*
        Ak sme skoro na 100 %,
        snapneme zoom presne na 100 %.
      */

      if (nextZoom <= 1.02) {
        nextZoom = 1;

        setPosition({
          x: 0,
          y: 0,
        });
      }

      setZoom(Number(nextZoom.toFixed(2)));

      return;
    }

    /*
      PAN

      Funguje pri zoome > 100 %.
    */

    if (pointers.current.size === 1 && zoom > 1 && isDragging) {
      setPosition({
        x: event.clientX - dragStart.current.x,

        y: event.clientY - dragStart.current.y,
      });
    }
  };

  /* ========================================
     POINTER UP
  ======================================== */

  const handlePointerUp = (event) => {
    const pointerCountBeforeDelete = pointers.current.size;

    const wasSinglePointer = pointerCountBeforeDelete === 1;

    pointers.current.delete(event.pointerId);

    /*
      SWIPE

      Swipe stránky povoľujeme
      iba pri 100 % zoome.
    */

    if (wasSinglePointer && zoom === 1) {
      const deltaX = event.clientX - swipeStart.current.x;

      const deltaY = event.clientY - swipeStart.current.y;

      const duration = Date.now() - swipeStart.current.time;

      const SWIPE_DISTANCE = 50;
      const SWIPE_TIME = 600;

      const isHorizontal = Math.abs(deltaX) > Math.abs(deltaY);

      if (
        isHorizontal &&
        Math.abs(deltaX) > SWIPE_DISTANCE &&
        duration < SWIPE_TIME
      ) {
        /*
          Swipe LEFT
          → ďalšia strana
        */

        if (deltaX < 0) {
          bookRef.current?.pageFlip().flipNext();
        }

        /*
          Swipe RIGHT
          → predchádzajúca strana
        */

        if (deltaX > 0) {
          bookRef.current?.pageFlip().flipPrev();
        }
      }
    }

    setIsDragging(false);

    /*
      Koniec pinch gesture.
    */

    if (pointers.current.size < 2) {
      pinchStart.current.distance = 0;
    }

    /*
      Ak po pinch ostal jeden prst,
      pripravíme ho na ďalší pan.
    */

    if (pointers.current.size === 1 && zoom > 1) {
      const remainingPointer = Array.from(pointers.current.values())[0];

      dragStart.current = {
        x: remainingPointer.x - position.x,

        y: remainingPointer.y - position.y,
      };
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  /* ========================================
     POINTER CANCEL
  ======================================== */

  const handlePointerCancel = (event) => {
    pointers.current.delete(event.pointerId);

    setIsDragging(false);

    pinchStart.current.distance = 0;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  /* ========================================
     KEYBOARD
  ======================================== */

  useEffect(() => {
    const handleKeyDown = (event) => {
      const tag = event.target.tagName;

      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        return;
      }

      if (event.key === "ArrowRight") {
        bookRef.current?.pageFlip().flipNext();
      }

      if (event.key === "ArrowLeft") {
        bookRef.current?.pageFlip().flipPrev();
      }

      if (event.key === "Escape") {
        resetZoom();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  /* ========================================
     LOADING
  ======================================== */

  if (!images.length) {
    return <p className="image-flipbook-loading">Načítavam leták...</p>;
  }

  /* ========================================
     BOOK CENTERING
  ======================================== */

  const getBookOffset = () => {
    /*
      Mobile = jedna strana.
    */

    if (isMobile) {
      return 0;
    }

    /*
      Cover
    */

    if (currentPage === 0) {
      return -pageWidth / 2;
    }

    /*
      Posledná strana
    */

    if (currentPage === images.length - 1) {
      return pageWidth / 2;
    }

    /*
      Dvojstrana
    */

    return 0;
  };

  const bookOffset = getBookOffset();

  /* ========================================
     PAGE FLIP
  ======================================== */

  const handleFlip = (event) => {
    const newPage = event.data;

    setCurrentPage(newPage);

    /*
      Zoom zachovávame medzi stránkami,
      ale pan pozíciu resetneme.
    */

    if (zoom > 1) {
      setPosition(getZoomPosition(newPage));
    } else {
      setPosition({
        x: 0,
        y: 0,
      });
    }

    setIsDragging(false);

    pointers.current.clear();
  };

  /* ========================================
     HIGH RES PAGES

     High-res 1240px sa načíta
     až od 130 % zoomu.

     Mobile:
     - aktuálna strana

     Desktop/tablet:
     - aktuálna dvojstrana
  ======================================== */

  const shouldUseHighRes = (index) => {
    if (zoom < 1.3) {
      return false;
    }

    /*
      Mobile
    */

    if (isMobile) {
      return index === currentPage;
    }

    /*
      Cover
    */

    if (currentPage === 0) {
      return index === 0;
    }

    /*
      Posledná strana
    */

    if (currentPage === images.length - 1) {
      return index === images.length - 1;
    }

    /*
      Desktop/tablet dvojstrana
    */

    return index === currentPage || index === currentPage + 1;
  };

  /* ========================================
     JSX
  ======================================== */

  return (
    <div className="image-flipbook-wrapper">
      <div
        className={`image-flipbook ${zoom > 1 ? "is-zoomed" : ""}`}
        style={{
          "--viewer-height": `${pageHeight + (isMobile ? 30 : 50)}px`,
        }}
        onWheel={handleWheel}
        onDoubleClick={handleDoubleClick}
      >
        {/* MOBILE LEFT ARROW */}

        {isMobile && currentPage > 0 && (
          <button
            type="button"
            className="
                mobile-page-arrow
                mobile-page-arrow-left
              "
            onClick={() => bookRef.current?.pageFlip().flipPrev()}
            aria-label="Predchádzajúca strana"
          >
            ‹
          </button>
        )}

        {/* MOBILE RIGHT ARROW */}

        {isMobile && currentPage < images.length - 1 && (
          <button
            type="button"
            className="
                mobile-page-arrow
                mobile-page-arrow-right
              "
            onClick={() => bookRef.current?.pageFlip().flipNext()}
            aria-label="Nasledujúca strana"
          >
            ›
          </button>
        )}

        <div
          className="image-book-center"
          style={{
            transform: `translateX(${bookOffset}px)`,
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          <div
            className={`
              image-book-scale
              ${zoom > 1 ? "is-zoomed" : ""}
              ${isDragging ? "is-dragging" : ""}
            `}
            style={{
              transform: `
                translate(
                  ${position.x}px,
                  ${position.y}px
                )
                scale(${zoom})
              `,
            }}
          >
            <HTMLFlipBook
              key={`${isMobile}-${isTablet}`}
              ref={bookRef}
              width={pageWidth}
              height={pageHeight}
              size="fixed"
              showCover={!isMobile}
              usePortrait={isMobile}
              mobileScrollSupport={true}
              useMouseEvents={false}
              drawShadow={true}
              flippingTime={600}
              onFlip={handleFlip}
            >
              {images.map((image, index) => {
                const highRes = shouldUseHighRes(index);

                return (
                  <div className="image-page" key={image._key || index}>
                    <img
                      src={
                        highRes
                          ? urlFor(image, 1240, 92)
                          : urlFor(image, 800, 87)
                      }
                      srcSet={
                        highRes
                          ? undefined
                          : `
                              ${urlFor(image, 640, 85)} 640w,
                              ${urlFor(image, 800, 87)} 800w,
                              ${urlFor(image, 1000, 88)} 1000w
                            `
                      }
                      sizes={
                        highRes
                          ? undefined
                          : isMobile
                            ? "320px"
                            : isTablet
                              ? "380px"
                              : "500px"
                      }
                      alt={`Strana ${index + 1}`}
                      loading={index === 0 ? "eager" : "lazy"}
                      fetchPriority={index === 0 ? "high" : "auto"}
                      decoding="async"
                      draggable="false"
                    />
                  </div>
                );
              })}
            </HTMLFlipBook>
          </div>
        </div>
      </div>

      {/* =================================
          TOOLBAR
      ================================= */}

      <div className="image-flipbook-toolbar">
        <button
          type="button"
          onClick={zoomOut}
          disabled={zoom <= 1}
          title="Oddialiť"
          aria-label="Oddialiť"
        >
          −
        </button>

        <button
          type="button"
          className="zoom-value"
          onClick={resetZoom}
          title="Obnoviť zoom"
        >
          {Math.round(zoom * 100)}%
        </button>

        <button
          type="button"
          onClick={zoomIn}
          disabled={zoom >= maxZoom}
          title="Priblížiť"
          aria-label="Priblížiť"
        >
          +
        </button>

        <div className="toolbar-divider" />

        <button
          type="button"
          onClick={() => bookRef.current?.pageFlip().flipPrev()}
          title="Predchádzajúca strana"
          aria-label="Predchádzajúca strana"
        >
          ‹
        </button>

        <div className="image-page-counter">
          <span>{currentPage + 1}</span>

          <span className="page-divider">/</span>

          <span>{images.length}</span>
        </div>

        <button
          type="button"
          onClick={() => bookRef.current?.pageFlip().flipNext()}
          title="Nasledujúca strana"
          aria-label="Nasledujúca strana"
        >
          ›
        </button>
      </div>
    </div>
  );
}
