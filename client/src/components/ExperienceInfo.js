import Wrapper from '../assets/wrappers/ExperienceInfo';

const ExperienceInfo = ({ icon, text }) => {
  return (
    <Wrapper>
      <span className="icon">{icon}</span>
      <span className="text">{text}</span>
    </Wrapper>
  );
};

export default ExperienceInfo;
