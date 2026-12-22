import FlexCarousel from './FlexCarousel';

const ITEMS = [
  { src: '/carousel/2Q0A9552.jpg', alt: 'SCIEnT moment 1', title: 'SCIEnT' },
  { src: '/carousel/20261009_182739.jpg', alt: 'SCIEnT moment 2', title: 'Workshops' },
  { src: '/carousel/IMG_0249.jpg', alt: 'SCIEnT moment 3', title: 'Prototyping' },
  { src: '/carousel/IMG_5150.PNG', alt: 'SCIEnT moment 5', title: 'Ideas' },
  { src: '/carousel/JPK12134.JPG', alt: 'SCIEnT moment 6', title: 'Team' },
  { src: '/carousel/JPK19676.JPG', alt: 'SCIEnT moment 7', title: 'Projects' },
  { src: '/carousel/JPK19685.JPG', alt: 'SCIEnT moment 8', title: 'Events' },
];

export default function FlexCarouselSection() {
  return (
    <section id="gallery" className="flex-carousel-section">
      <div className="flex-carousel-frame">
        <FlexCarousel
          items={ITEMS}
          preset="liquid"
          intro="rise"
          cardHeight={0.5}
          gap={12}
          squeeze={0.2}
          focusOnClick
          captions
          captureWheel={false}
        />
      </div>
    </section>
  );
}