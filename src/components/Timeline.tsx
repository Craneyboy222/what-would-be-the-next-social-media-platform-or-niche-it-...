import React from 'react';

interface TimelineEvent {
  time: string;
  title: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="timeline">
      <div className="flow-root">
        <ul className="-mb-8">
          {events.map((event, index) => (
            <li key={index}>
              <div className="relative pb-8">
                {index !== events.length - 1 && <span className="absolute top-5 left-5 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true"></span>}
                <div className="relative flex items-start space-x-3">
                  <div className="relative">
                    <span className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center ring-8 ring-white">
                      <span className="text-white">{event.time}</span>
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                    <div>
                      <p className="text-sm text-gray-500">
                        <strong className="font-medium text-gray-900">{event.title}</strong>
                      </p>
                      <p className="text-sm text-gray-500">{event.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Timeline;