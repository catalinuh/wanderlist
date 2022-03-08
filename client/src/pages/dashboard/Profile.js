import { useState } from 'react';
import { FormRow, Alert } from '../../components';
import { useAppContext } from '../../context/appContext';

const Profile = () => {
  const { user, showAlert, displayAlert, updateUser, isLoading } =
    useAppContext();
  const [name, setName] = useState(user?.name);
  const [lastName, setLastName] = useState(user?.lastName);
  const [email, setEmail] = useState(user?.email);
  const [location, setLocation] = useState(user?.location);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !lastName || !location) {
      displayAlert();
      return;
    }

    updateUser({ name, email, lastName, location });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Profile</h3>
      {/* If showAlert is true, display Alert component */}
      {showAlert && <Alert />}

      {/* Name */}
      <div className="form-center">
        <FormRow
          type="text"
          labelText="Name"
          name="name"
          value={name}
          handleChange={(e) => setName(e.target.value)}
        />
        <FormRow
          type="text"
          labelText="Last Name"
          name="lastName"
          value={lastName}
          handleChange={(e) => setLastName(e.target.value)}
        />
        <FormRow
          type="text"
          labelText="Email"
          name="email"
          value={email}
          handleChange={(e) => setEmail(e.target.value)}
        />
        <FormRow
          type="text"
          labelText="Location"
          name="location"
          value={location}
          handleChange={(e) => setLocation(e.target.value)}
        />
        <button className="btn btn-block" type="submit" disabled={isLoading}>
          {isLoading ? 'Please Wait...' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
};

export default Profile;
