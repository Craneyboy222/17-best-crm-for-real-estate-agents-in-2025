import React from 'react';

interface TimelineItem {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="timeline">
      <ul className="relative border-l border-gray-200">
        {items.map((item, index) => (
          <li key={index} className="mb-10 ml-6">
            <div className="absolute w-3 h-3 bg-blue-500 rounded-full mt-1.5 -left-1.5 border border-white"></div>
            <time className="mb-1 text-sm font-normal leading-none text-gray-400">
              {item.date}
            </time>
            <h3 className="text-lg font-semibold text-gray-900">
              {item.title}
            </h3>
            <p className="text-base font-normal text-gray-500">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Timeline;