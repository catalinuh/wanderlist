import { useAppContext } from '../context/appContext';
import { useEffect } from 'react';
import Loading from './Loading';
import Experience from './Experience';
import PageBtnContainer from './PageBtnContainer';
import Wrapper from '../assets/wrappers/ExpsContainer';

const ExpsContainer = () => {
  const {
    getExps,
    experiences,
    isLoading,
    page,
    totalExps,
    search,
    sort,
    numOfPages,
  } = useAppContext();

  useEffect(() => {
    getExps();
    // eslint-disable-next-line
  }, [page, search, sort]);

  if (isLoading) {
    return <Loading center />;
  }

  if (experiences.length === 0) {
    return (
      <div>
        <h2>No experiences to display... why not create one right now?</h2>
      </div>
    );
  }

  return (
    <Wrapper>
      <h5>
        {totalExps} experience{experiences.length > 1 && 's'} found
      </h5>
      <div className="experiences">
        {experiences.map((exp) => {
          return <Experience key={exp._id} {...exp} />;
        })}
      </div>
      {numOfPages > 1 && <PageBtnContainer />}
    </Wrapper>
  );
};

export default ExpsContainer;
