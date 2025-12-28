import { memo } from 'react';

function MorphingShapes() {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" style={{ contain: 'layout style paint' }}>
            {/* Morphing Shape 1 */}
            <div
                className="morphing-shape absolute w-[400px] h-[400px] blur-[60px]"
                style={{
                    top: '10%',
                    left: '-15%',
                    willChange: 'transform',
                }}
            />

            {/* Morphing Shape 2 */}
            <div
                className="morphing-shape absolute w-[350px] h-[350px] blur-[70px]"
                style={{
                    bottom: '-10%',
                    right: '-10%',
                    animationDelay: '2s',
                    willChange: 'transform',
                }}
            />

            {/* Morphing Shape 3 */}
            <div
                className="morphing-shape absolute w-[300px] h-[300px] blur-[50px]"
                style={{
                    top: '40%',
                    right: '20%',
                    animationDelay: '4s',
                    willChange: 'transform',
                }}
            />
        </div>
    );
}

export default memo(MorphingShapes);
