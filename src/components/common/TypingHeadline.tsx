import React, { useState, useEffect } from 'react';

interface TypingHeadlineProps {
  phrases?: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  prefix?: string;
  cursorClassName?: string;
}

const DEFAULT_PHRASES = [
  'A World of Stories. One Destination.',
  'Read More. Discover More.',
  'Where Learning Meets Creativity.',
  'Everything for Your Ideas.',
  'Make Every Page Count.'
];

export const TypingHeadline: React.FC<TypingHeadlineProps> = ({
  phrases = DEFAULT_PHRASES,
  className = '',
  typingSpeed = 75,
  deletingSpeed = 40,
  pauseDuration = 2200,
  prefix = '',
  cursorClassName = 'text-brass',
}) => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    // Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setDisplayText(phrases[0]);
      return;
    }

    const currentPhrase = phrases[phraseIndex % phrases.length];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayText.length < currentPhrase.length) {
        timer = setTimeout(() => {
          setDisplayText(currentPhrase.slice(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        // Finished typing full phrase, pause before deleting
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      }
    } else {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentPhrase.slice(0, displayText.length - 1));
        }, deletingSpeed);
      } else {
        // Finished deleting, move to next phrase
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={`inline-block font-serif ${className}`}>
      {prefix && <span className="mr-2">{prefix}</span>}
      <span>{displayText}</span>
      <span
        aria-hidden="true"
        className={`inline-block ml-1 font-sans font-light animate-pulse ${cursorClassName}`}
        style={{ animationDuration: '0.9s' }}
      >
        |
      </span>
    </span>
  );
};
