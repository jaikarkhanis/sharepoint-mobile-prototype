import Section from '../components/Section';
import PersonCard from '../components/PersonCard';
import { people } from '../data/mockData';
import './PeopleScreen.css';

const PeopleScreen = () => {
  return (
    <div className="people-screen">
      <Section title="Recent collaborators" showMore={true}>
        {people.map(person => (
          <div key={person.id} className="person-card-extended">
            <PersonCard person={person} />
            <div className="person-extended-activity">{person.recentActivity}</div>
          </div>
        ))}
      </Section>
    </div>
  );
};

export default PeopleScreen;
