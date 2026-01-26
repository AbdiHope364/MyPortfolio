import { motion } from 'framer-motion';

const MotionCircle = () => {
  const circles = [
    { size: 400, color: 'from-blue-500/10 to-cyan-500/10', delay: 0 },
    { size: 300, color: 'from-purple-500/10 to-pink-500/10', delay: 0.2 },
    { size: 200, color: 'from-yellow-500/10 to-orange-500/10', delay: 0.4 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {circles.map((circle, index) => (
        <motion.div
          key={index}
          className={`absolute rounded-full bg-gradient-to-br ${circle.color} blur-3xl`}
          style={{
            width: circle.size,
            height: circle.size,
            top: '50%',
            right: '10%',
            transform: 'translateY(-50%)',
          }}
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            delay: circle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 bg-primary/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 5 + 3,
            delay: Math.random() * 2,
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
};

export default MotionCircle;
