import { user } from '../data/mockData';
import './Greeting.css';

const Greeting = () => {
  const getTimeOfDay = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'morning';
    if (hour < 18) return 'afternoon';
    return 'evening';
  };

  return (
    <div className="greeting">
      <h1 className="greeting-text">
        Good {getTimeOfDay()}, {user.name}
      </h1>
    </div>
  );
};

export default Greeting;
