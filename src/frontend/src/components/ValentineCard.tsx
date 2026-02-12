import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

export default function ValentineCard() {
  const [accepted, setAccepted] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isInitialPosition, setIsInitialPosition] = useState(true);
  const [noButtonDimensions, setNoButtonDimensions] = useState({ width: 0, height: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  // Capture the "No" button dimensions on first render
  useEffect(() => {
    if (noButtonRef.current && isInitialPosition) {
      const rect = noButtonRef.current.getBoundingClientRect();
      setNoButtonDimensions({ width: rect.width, height: rect.height });
    }
  }, [isInitialPosition]);

  const moveNoButton = () => {
    if (!cardRef.current || !noButtonRef.current) return;

    const card = cardRef.current;
    const button = noButtonRef.current;
    const cardRect = card.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    
    // Get card padding
    const cardStyle = window.getComputedStyle(card);
    const paddingLeft = parseInt(cardStyle.paddingLeft);
    const paddingTop = parseInt(cardStyle.paddingTop);
    const paddingRight = parseInt(cardStyle.paddingRight);
    const paddingBottom = parseInt(cardStyle.paddingBottom);
    
    // Get border radius for corner safety inset
    const borderRadius = parseInt(cardStyle.borderRadius);
    const cornerInset = Math.min(borderRadius * 0.3, 20); // Safety margin for rounded corners

    // Calculate the available space inside the card (excluding padding and corner safety)
    const availableWidth = cardRect.width - paddingLeft - paddingRight - (cornerInset * 2);
    const availableHeight = cardRect.height - paddingTop - paddingBottom - (cornerInset * 2);

    // Button dimensions
    const buttonWidth = buttonRect.width;
    const buttonHeight = buttonRect.height;

    // Calculate safe boundaries (button must stay completely inside)
    const minX = cornerInset;
    const maxX = availableWidth - buttonWidth + cornerInset;
    const minY = cornerInset;
    const maxY = availableHeight - buttonHeight + cornerInset;

    // Generate random position within safe boundaries
    const randomX = Math.max(minX, Math.min(maxX, Math.random() * (maxX - minX) + minX));
    const randomY = Math.max(minY, Math.min(maxY, Math.random() * (maxY - minY) + minY));

    setNoButtonPosition({ x: randomX, y: randomY });
    setIsInitialPosition(false);
  };

  const handleNoInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    moveNoButton();
  };

  const handleYesClick = () => {
    setAccepted(true);
  };

  return (
    <div className="w-full max-w-md">
      <div
        ref={cardRef}
        className="relative bg-white rounded-3xl shadow-2xl p-8 md:p-12 min-h-[500px] overflow-hidden"
      >
        {!accepted ? (
          <>
            {/* Bear Face */}
            <div className="relative z-0 mb-6 flex justify-center animate-bounce-slow">
              <img
                src="/assets/generated/bear-face-transparent.dim_200x200.png"
                alt="Cute bear face"
                className="w-32 h-32 md:w-40 md:h-40"
              />
            </div>

            {/* Question */}
            <h1 className="relative z-0 text-2xl md:text-3xl font-bold text-center mb-8 text-valentine-dark leading-relaxed">
              Heyy Keerthana, Will You Be My Valentine?{' '}
              <Heart className="inline-block text-valentine-red fill-valentine-red w-7 h-7 animate-pulse" />
            </h1>

            {/* Buttons Area */}
            <div className="relative z-0 flex justify-center items-center gap-6 mt-12">
              <Button
                onClick={handleYesClick}
                size="lg"
                className="bg-valentine-red hover:bg-valentine-red-dark text-white font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
              >
                Yes
              </Button>

              {/* No Button - Initially in flex, then replaced by placeholder */}
              {isInitialPosition ? (
                <Button
                  ref={noButtonRef}
                  size="lg"
                  variant="outline"
                  className="font-semibold px-8 py-6 text-lg rounded-full border-2 border-valentine-gray hover:border-valentine-gray hover:bg-transparent text-valentine-gray shadow-md transition-all duration-300 ease-out pointer-events-auto"
                  onMouseEnter={moveNoButton}
                  onTouchStart={handleNoInteraction}
                  onClick={handleNoInteraction}
                  onPointerDown={handleNoInteraction}
                >
                  No
                </Button>
              ) : (
                // Invisible placeholder to maintain "Yes" button position
                <div
                  style={{
                    width: `${noButtonDimensions.width}px`,
                    height: `${noButtonDimensions.height}px`,
                  }}
                  className="invisible"
                  aria-hidden="true"
                />
              )}
            </div>

            {/* No Button - Absolutely positioned after first interaction, can move anywhere */}
            {!isInitialPosition && (
              <Button
                ref={noButtonRef}
                size="lg"
                variant="outline"
                className="absolute font-semibold px-8 py-6 text-lg rounded-full border-2 border-valentine-gray hover:border-valentine-gray hover:bg-transparent text-valentine-gray shadow-md transition-all duration-300 ease-out z-20 pointer-events-auto"
                style={{
                  left: `${noButtonPosition.x}px`,
                  top: `${noButtonPosition.y}px`,
                }}
                onMouseEnter={moveNoButton}
                onTouchStart={handleNoInteraction}
                onClick={handleNoInteraction}
                onPointerDown={handleNoInteraction}
              >
                No
              </Button>
            )}
          </>
        ) : (
          <>
            {/* Bear Face - Success State with Blushy Smiley Bear */}
            <div className="mb-6 flex justify-center animate-bounce-slow">
              <img
                src="/assets/generated/bear-face-smile-blush-transparent.dim_200x200.png"
                alt="Happy blushy bear face"
                className="w-32 h-32 md:w-40 md:h-40"
              />
            </div>

            {/* Success Message */}
            <div className="text-center space-y-4 animate-fade-in">
              <h2 className="text-2xl md:text-3xl font-bold text-valentine-dark leading-relaxed">
                I knew you'd say Yes 😘
              </h2>
              <p className="text-lg text-valentine-gray-dark mt-4">
                Please take a screenshot and send it to Jagan.
              </p>
              <div className="flex justify-center mt-6">
                <Heart className="text-valentine-red fill-valentine-red w-12 h-12 animate-pulse" />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="text-center mt-8 text-valentine-gray-dark text-sm">
        <p>
          © 2026. Built with <Heart className="inline-block w-4 h-4 text-valentine-red fill-valentine-red" /> using{' '}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-valentine-red transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
