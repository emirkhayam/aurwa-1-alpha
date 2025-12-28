import { useEffect, useState } from 'react';

export function useTypedText(texts, options = {}) {
    const {
        typeSpeed = 100,
        deleteSpeed = 50,
        delayBetweenTexts = 2000,
        loop = true
    } = options;

    const [displayText, setDisplayText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (!texts || texts.length === 0) return;

        const currentText = texts[currentIndex];
        let timeout;

        if (!isDeleting) {
            // Typing
            if (displayText.length < currentText.length) {
                timeout = setTimeout(() => {
                    setDisplayText(currentText.slice(0, displayText.length + 1));
                }, typeSpeed);
            } else {
                // Finished typing, wait before deleting
                timeout = setTimeout(() => {
                    setIsDeleting(true);
                }, delayBetweenTexts);
            }
        } else {
            // Deleting
            if (displayText.length > 0) {
                timeout = setTimeout(() => {
                    setDisplayText(displayText.slice(0, -1));
                }, deleteSpeed);
            } else {
                // Finished deleting, move to next text
                setIsDeleting(false);
                if (loop || currentIndex < texts.length - 1) {
                    setCurrentIndex((currentIndex + 1) % texts.length);
                }
            }
        }

        return () => clearTimeout(timeout);
    }, [displayText, currentIndex, isDeleting, texts, typeSpeed, deleteSpeed, delayBetweenTexts, loop]);

    return displayText;
}
