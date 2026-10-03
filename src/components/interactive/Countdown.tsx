import React, { useState, useEffect } from 'react';

export interface CountdownProps {
  targetDate: string; 
  completedMessage?: string;
  className?: string;
  cardClassName?: string;
  numberClassName?: string;
  labelClassName?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isCompleted: boolean;
}

const calculateTimeLeft = (targetDate: string): TimeLeft => {
  const difference = +new Date(targetDate) - +new Date();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isCompleted: false,
  };
};

export const Countdown: React.FC<CountdownProps> = ({
  targetDate,
  completedMessage = '¡Llegó el gran día!',
  className = '',
  cardClassName = 'flex flex-col items-center justify-center p-3 bg-white/10 rounded-lg min-w-[65px]',
  numberClassName = 'text-2xl font-bold',
  labelClassName = 'text-xs uppercase tracking-wider opacity-80',
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetDate));

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!timeLeft) {
    return (
      <div className={`flex justify-center items-center gap-3 ${className}`}>
        {[0, 0, 0, 0].map((_, index) => (
          <div key={index} className={cardClassName}>
            <span className={numberClassName}>--</span>
            <span className={labelClassName}>...</span>
          </div>
        ))}
      </div>
    );
  }

  if (timeLeft.isCompleted) {
    return (
      <div className={`text-center font-medium p-4 ${className}`}>
        <p className={numberClassName}>{completedMessage}</p>
      </div>
    );
  }

  const timeUnits = [
    { label: 'Días', value: timeLeft.days },
    { label: 'Hs', value: timeLeft.hours },
    { label: 'Min', value: timeLeft.minutes },
    { label: 'Seg', value: timeLeft.seconds },
  ];

  return (
    <div className={`flex justify-center items-center gap-2 sm:gap-4 ${className}`}>
      {timeUnits.map((unit, index) => (
        <div key={index} className={cardClassName}>
          <span className={numberClassName}>
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className={labelClassName}>{unit.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Countdown;