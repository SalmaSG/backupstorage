import WelcomeBanner from './components/WelcomeBanner';
import CourseList from './components/CourseList';
import StateDemo from './components/StateDemo';
import ConditionalsDemo from './components/ConditionalsDemo';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '2rem' }}>
      <h1>Dharwad Hubballi Tutor Courses</h1>
      <WelcomeBanner />
      <StateDemo />
      <ConditionalsDemo />
      <CourseList />
    </div>
  );
}

export default App;