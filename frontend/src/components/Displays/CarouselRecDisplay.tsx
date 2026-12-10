import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

import CarouselMovieCard from "../Cards/CarouselMovieCard";

import {
    PickRandomResponse,
    PickRecommendationResponse,
} from "../../types/WatchlistTypes";
import { RecommendationResponse } from "../../types/RecommendationsTypes";

const responsive = {
    large: {
        breakpoint: { max: 3000, min: 1280 },
        items: 4,
        slidesToSlide: 3,
    },
};

interface CarouselRecDisplayProps {
    recommendations:
        | RecommendationResponse[]
        | PickRandomResponse[]
        | PickRecommendationResponse[];
}

const CarouselRecDisplay = ({ recommendations }: CarouselRecDisplayProps) => {
    return (
        <div className="relative h-fit w-full mx-auto flex flex-col rounded-2xl border border-[#302B26] bg-[#181513] overflow-hidden">
            <Carousel
                swipeable={false}
                draggable={false}
                showDots={true}
                arrows={true}
                centerMode={true}
                responsive={responsive}
                ssr={false}
                infinite={true}
                autoPlay={false}
                rewindWithAnimation={true}
                customTransition="transform 850ms cubic-bezier(0.22, 1, 0.36, 1)"
                containerClass="carousel-container relative pt-7 pb-12"
                itemClass="px-2"
                dotListClass="absolute bottom-2.5 left-1/2 -translate-x-1/2 h-fit w-fit my-2 text-xs flex justify-center"
            >
                {recommendations.map((rec) => (
                    <CarouselMovieCard key={rec.url} recommendation={rec} />
                ))}
            </Carousel>
            <div className="pointer-events-none absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-[#181513] to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-[#181513] to-transparent" />
        </div>
    );
};

export default CarouselRecDisplay;
