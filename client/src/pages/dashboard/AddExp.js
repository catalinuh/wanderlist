// import {
//   GiPalmTree,
//   GiMountainRoad,
//   GiModernCity,
//   GiFarmTractor,
//   GiBriefcase,
// } from 'react-icons/gi';
import { FormRow, Alert } from '../../components';
import { useAppContext } from '../../context/appContext';
import Wrapper from '../../assets/wrappers/DashboardFormPage';

const AddExp = () => {
  const {
    isEditing,
    showAlert,
    displayAlert,
    experienceLocation,
    startDate,
    endDate,
    pictures,
    notablePlaces,
    journalEntry,
    handleChange,
    clearValues,
  } = useAppContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('u pressed submit!');

    if (!experienceLocation || !startDate || !endDate) {
      displayAlert();
      return;
    }
  };

  const handleExpInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    handleChange({ name, value });
  };

  // const iconSelect = (e) => {
  //   console.log('u clicked an icon!', e.target.value);
  // };

  return (
    <Wrapper>
      <form className="form">
        <h3>{isEditing ? 'edit experience' : 'add experience'} </h3>
        {showAlert && <Alert />}

        {/* location */}
        <div className="form-center">
          <FormRow
            type="text"
            labelText="Location"
            name="experienceLocation"
            value={experienceLocation}
            handleChange={handleExpInput}
          />

          {/* start date */}
          <FormRow
            type="date"
            labelText="Start Date"
            name="startDate"
            value={startDate}
            handleChange={handleExpInput}
          />

          {/* end date */}
          <FormRow
            type="date"
            labelText="End Date"
            name="endDate"
            value={endDate}
            handleChange={handleExpInput}
          />

          {/* pictures */}
          <FormRow
            type="text"
            labelText="Pictures"
            name="pictures"
            value={pictures}
            handleChange={handleExpInput}
          />

          {/* notable places */}
          <FormRow
            type="text"
            labelText="Notable Places"
            name="notablePlaces"
            value={notablePlaces}
            handleChange={handleExpInput}
          />

          {/* journal entry */}
          <div className="journal-entry">
            <label htmlFor="journalEntry" className="form-label">
              Journal Entry
            </label>
            <textarea
              type="textarea"
              id="journalEntry"
              name="journalEntry"
              value={journalEntry}
              onChange={handleExpInput}
              className="form-input"
            />
          </div>

          {/* icon selection */}
          {/* <div className="icon-select">
            <label className="form-label">Journal Entry</label>
            <div className="icons">
              <GiPalmTree
                className="icon"
                value="test"
                onClick={(e, value) => iconSelect(e, value)}
              />
              <GiMountainRoad className="icon" onClick={iconSelect} />
              <GiModernCity className="icon" onClick={iconSelect} />
              <GiFarmTractor className="icon" onClick={iconSelect} />
              <GiBriefcase className="icon" onClick={iconSelect} />
            </div>
          </div> */}

          <div className="btn-container">
            <button
              className="btn btn-block submit-btn"
              type="submit"
              onClick={handleSubmit}
            >
              submit
            </button>
            <button
              className="btn btn-block clear-btn"
              onClick={(e) => {
                e.preventDefault();
                clearValues();
              }}
            >
              clear
            </button>
          </div>
        </div>
      </form>
    </Wrapper>
  );
};

export default AddExp;
