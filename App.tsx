
import React, { useState } from 'react';
import { VIDEOS, REVIEWS } from './constants';
import { Video, Review } from './types';

// Background component with a more faithful warped grid and starfield
const StarryWarpGridBackground: React.FC = () => {
    const gridSvg = `
    <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="0.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <g stroke="rgba(255,255,255,0.2)" fill="none" stroke-width="0.75" filter="url(#glow)">
        <path d="M -10 10 C 40 0, 160 0, 210 10" /> <path d="M -10 30 C 40 20, 160 20, 210 30" /> <path d="M -10 50 C 40 40, 160 40, 210 50" /> <path d="M -10 70 C 40 60, 160 60, 210 70" /> <path d="M -10 90 C 40 80, 160 80, 210 90" /> <path d="M -10 110 C 40 100, 160 100, 210 110" /> <path d="M -10 130 C 40 120, 160 120, 210 130" /> <path d="M -10 150 C 40 140, 160 140, 210 150" /> <path d="M -10 170 C 40 160, 160 160, 210 170" /> <path d="M -10 190 C 40 180, 160 180, 210 190" />
        <path d="M 10 -10 C 0 40, 0 160, 10 210" /> <path d="M 30 -10 C 20 40, 20 160, 30 210" /> <path d="M 50 -10 C 40 40, 40 160, 50 210" /> <path d="M 70 -10 C 60 40, 60 160, 70 210" /> <path d="M 90 -10 C 80 40, 80 160, 90 210" /> <path d="M 110 -10 C 100 40, 100 160, 110 210" /> <path d="M 130 -10 C 120 40, 120 160, 130 210" /> <path d="M 150 -10 C 140 40, 140 160, 150 210" /> <path d="M 170 -10 C 160 40, 160 160, 170 210" /> <path d="M 190 -10 C 180 40, 180 160, 190 210" />
      </g>
    </svg>
    `;
    const gridDataUrl = `url("data:image/svg+xml;base64,${btoa(gridSvg)}")`;

    const starStyles: React.CSSProperties = {
        backgroundImage: `radial-gradient(0.5px 0.5px at 20px 30px,white,transparent),radial-gradient(0.5px 0.5px at 90px 10px,white,transparent),radial-gradient(1px 1px at 40px 80px,white,transparent),radial-gradient(0.5px 0.5px at 150px 190px,white,transparent),radial-gradient(1px 1px at 120px 110px,white,transparent),radial-gradient(0.5px 0.5px at 180px 50px,white,transparent),radial-gradient(1px 1px at 70px 150px,white,transparent),radial-gradient(0.5px 0.5px at 10px 10px,white,transparent)`,
        backgroundSize: `200px 200px`,
    };

    return (
        <div className="fixed inset-0 z-0 bg-black">
            <div className="absolute inset-0 opacity-50" style={starStyles} />
            <div className="absolute inset-0 opacity-60" style={{ backgroundImage: gridDataUrl, backgroundRepeat: 'repeat' }} />
        </div>
    );
};

const VideoCard: React.FC<{ video: Video, isSmall?: boolean }> = ({ video, isSmall = false }) => {
    const cardContent = (
        <div className="relative aspect-video w-full bg-gray-800 group overflow-hidden">
            {video.youtubeId ? (
                <>
                    <img src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`} alt={video.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                        <svg className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path></svg>
                    </div>
                </>
            ) : (
                <div className="w-full h-full flex items-center justify-center">
                    <span className={`${isSmall ? 'text-3xl' : 'text-5xl'} text-gray-500 font-semibold`}>?</span>
                </div>
            )}
        </div>
    );

    const cardContainerClasses = "bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg overflow-hidden transition-all duration-300 hover:border-white/50 shadow-lg shadow-black/30";

    if (video.youtubeId) {
        return (
            <a href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noopener noreferrer" className={`${cardContainerClasses} block hover:scale-105`}>
                {cardContent}
                {!isSmall && (
                    <div className="p-4">
                        <h3 className="font-semibold text-lg truncate">{video.title}</h3>
                    </div>
                )}
            </a>
        );
    }

    return (
        <div className={cardContainerClasses}>
            {cardContent}
            {!isSmall && (
                <div className="p-4">
                    <h3 className="font-semibold text-lg truncate">{video.title}</h3>
                </div>
            )}
        </div>
    );
};

const StarRating: React.FC<{ rating: number | null }> = ({ rating }) => {
    const totalStars = 5;
    if (rating === null || rating < 1 || rating > 5) {
      return (
        <div className="flex items-center gap-1">
          {[...Array(totalStars)].map((_, index) => (
             <span key={index} className="text-2xl text-gray-600">?</span>
          ))}
        </div>
      );
    }
    return (
      <div className="flex items-center">
        {[...Array(totalStars)].map((_, index) => (
          <svg key={index} className={`w-5 h-5 fill-current ${index < rating ? 'text-yellow-400' : 'text-gray-600'}`} viewBox="0 0 24 24">
            <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"/>
          </svg>
        ))}
      </div>
    );
  };
  
const ReviewCard: React.FC<{ review: Review }> = ({ review }) => {
    const video = VIDEOS.find(v => v.id === review.videoId);
    return (
        <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 flex flex-col gap-4 shadow-lg shadow-black/30">
            <div className="flex items-center justify-between">
                <h3 className="font-bold text-xl">{review.channelName ?? '???'}</h3>
                <StarRating rating={review.rating} />
            </div>
            <blockquote className="border-l-4 border-gray-600 pl-4 italic text-gray-300">
                {review.message ?? 'Aucun avis pour le moment.'}
            </blockquote>
            <div>
                <h4 className="font-semibold mb-2 text-gray-400">Vidéo réalisée :</h4>
                {video ? <VideoCard video={video} isSmall={true} /> : <div className="aspect-video w-full flex items-center justify-center bg-gray-800 rounded-lg border border-gray-700"><span className="text-3xl text-gray-500 font-semibold">?</span></div>}
            </div>
        </div>
    );
};

const HomePage: React.FC<{ onNavigate: (page: 'portfolio' | 'reviews') => void }> = ({ onNavigate }) => (
    <div className="h-screen flex flex-col items-center justify-center text-center p-4">
        <div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter filter drop-shadow-[0_0_12px_rgba(255,255,255,0.7)]">
                One Pixel
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-gray-300">Monteur Vidéo</p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                 <button onClick={() => onNavigate('portfolio')} className="px-8 py-3 bg-white text-black font-semibold rounded-lg shadow-lg shadow-white/20 transition-all duration-300 hover:bg-gray-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white">
                    Portfolio
                </button>
                <button onClick={() => onNavigate('reviews')} className="px-8 py-3 bg-white text-black font-semibold rounded-lg shadow-lg shadow-white/20 transition-all duration-300 hover:bg-gray-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white">
                    Avis
                </button>
            </div>
        </div>
    </div>
);

const PortfolioPage: React.FC<{ onNavigate: () => void }> = ({ onNavigate }) => (
    <main id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
             <div className="flex justify-center items-center gap-6 mb-12">
                <h2 className="text-4xl font-bold">Mes Réalisations</h2>
                <button onClick={onNavigate} className="px-5 py-2 border border-gray-600 text-gray-300 font-semibold rounded-lg shadow-sm transition-all duration-300 hover:bg-gray-800 hover:text-white hover:border-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white">
                    &larr; Retour
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {VIDEOS.map(video => <VideoCard key={video.id} video={video} />)}
            </div>
        </div>
    </main>
);

const ReviewsPage: React.FC<{ onNavigate: () => void }> = ({ onNavigate }) => (
    <main id="reviews" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
             <div className="flex justify-center items-center gap-6 mb-12">
                <h2 className="text-4xl font-bold">Avis des Clients</h2>
                <button onClick={onNavigate} className="px-5 py-2 border border-gray-600 text-gray-300 font-semibold rounded-lg shadow-sm transition-all duration-300 hover:bg-gray-800 hover:text-white hover:border-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white">
                    &larr; Retour
                </button>
            </div>
            <div className="grid grid-cols-1 gap-8">
                {REVIEWS.map(review => <ReviewCard key={review.id} review={review} />)}
            </div>
        </div>
    </main>
);


const App: React.FC = () => {
    const [page, setPage] = useState<'home' | 'portfolio' | 'reviews'>('home');

    const navigateTo = (p: 'home' | 'portfolio' | 'reviews') => {
        setPage(p);
        window.scrollTo(0, 0);
    };

    return (
        <div className="relative min-h-screen">
            <StarryWarpGridBackground />
            <div className="relative z-10">
                {page === 'home' && <HomePage onNavigate={(p) => navigateTo(p)} />}
                {page === 'portfolio' && <PortfolioPage onNavigate={() => navigateTo('home')} />}
                {page === 'reviews' && <ReviewsPage onNavigate={() => navigateTo('home')} />}
            </div>
        </div>
    );
};

export default App;
