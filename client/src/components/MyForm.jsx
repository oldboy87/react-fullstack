export default function MyForm() {
  return (
    <section id="section-form">
      <form id="feedback-form">
        <fieldset>
          <legend>Personal Information</legend>
          Please enter your information:
          <div>
            <label htmlFor="firstname">First Name: </label>
            <input type="text" name="firstname" required maxLength="30" />
          </div>
          <div>
            <label htmlFor="surname">Surname: </label>
            <input type="text" name="surname" required maxLength="30" />
          </div>
          <div>
            <label htmlFor="email">Email: </label>
            <input type="email" name="email" required maxLength="30" />
          </div>
          Gender:
          <div>
            <label htmlFor="genderMale">Male: </label>
            <input type="radio" id="genderMale" name="gender" value="male" />
            <label htmlFor="genderFemale">Female: </label>
            <input
              type="radio"
              id="genderFemale"
              name="gender"
              value="female"
            />
            <label htmlFor="genderNonbinary">Non-binary: </label>
            <input
              type="radio"
              id="genderNonbinary"
              name="gender"
              value="nonbinary"
            />
            <label htmlFor="genderOther">
              Other / Prefer Not to Disclose:{" "}
            </label>
            <input
              type="radio"
              id="genderOther"
              name="gender"
              value="other"
              checked
            />
          </div>
          <label htmlFor="ageSelect">Your Age Category:</label>
          <select id="ageSelect" name="age">
            <option value="">--Please choose an option--</option>
            <option value="16to25">16-25</option>
            <option value="26to35">26-35</option>
            <option value="36to45">36-45</option>
            <option value="46to55">46-55</option>
            <option value="56to65">56-65</option>
            <option value="over65">Over 65</option>
          </select>
        </fieldset>

        <fieldset>
          <legend>Your Feedback</legend>
          How would you rate each of the following?
          <div>
            How immersed in the experience did you feel from the way the rooms
            looked and sound?
            <label htmlFor="rateImmersion1">1 star: </label>
            <input
              type="radio"
              id="rateImmersion1"
              name="immersion"
              value="1"
            />
            <label htmlFor="rateImmersion2">2 star: </label>
            <input
              type="radio"
              id="rateImmersion2"
              name="immersion"
              value="2"
            />
            <label htmlFor="rateImmersion3">3 star: </label>
            <input
              type="radio"
              id="rateImmersion3"
              name="immersion"
              value="3"
              checked
            />
            <label htmlFor="rateImmersion4">4 star: </label>
            <input
              type="radio"
              id="rateImmersion4"
              name="immersion"
              value="4"
            />
            <label htmlFor="rateImmersion5">4 star: </label>
            <input
              type="radio"
              id="rateImmersion5"
              name="immersion"
              value="5"
            />
          </div>
          <div>
            How convincing or enjoyable did you find the performances of the
            actors?
            <label htmlFor="rateActing1">1 star: </label>
            <input type="radio" id="rateActing1" name="acting" value="1" />
            <label htmlFor="rateActing2">2 star: </label>
            <input type="radio" id="rateActing2" name="acting" value="2" />
            <label htmlFor="rateActing3">3 star: </label>
            <input
              type="radio"
              id="rateActing3"
              name="acting"
              value="3"
              checked
            />
            <label htmlFor="rateActing4">4 star: </label>
            <input type="radio" id="rateActing4" name="acting" value="4" />
            <label htmlFor="rateActing5">4 star: </label>
            <input type="radio" id="rateActing5" name="acting" value="5" />
          </div>
          <div>
            How enjoyable were the challenges you faced?
            <label htmlFor="rateChallenge1">1 star: </label>
            <input
              type="radio"
              id="rateChallenge1"
              name="challenge"
              value="1"
            />
            <label htmlFor="rateChallenge2">2 star: </label>
            <input
              type="radio"
              id="rateChallenge2"
              name="challenge"
              value="2"
            />
            <label htmlFor="rateChallenge3">3 star: </label>
            <input
              type="radio"
              id="rateChallenge3"
              name="challenge"
              value="3"
              checked
            />
            <label htmlFor="rateChallenge4">4 star: </label>
            <input
              type="radio"
              id="rateChallenge4"
              name="challenge"
              value="4"
            />
            <label htmlFor="rateChallenge5">4 star: </label>
            <input
              type="radio"
              id="rateChallenge5"
              name="challenge"
              value="5"
            />
          </div>
          <label htmlFor="comment">
            Please leave any additional comments here:
          </label>
          <input id="commentbox" type="text" name="comment" />
          <div></div>
        </fieldset>
        <button type="submit">Submit Feedback</button>
      </form>
    </section>
  );
}

//copied from class demo just for reference:
//verbose:

// export default function MyForm() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   function handleNameChange(event) {
//     setName(event.target.value);
//   }

//   function handleEmailChange(event) {
//     setEmail(event.target.value);
//   }

//   function handlePasswordChange(event) {
//     setPassword(event.target.value);
//   }

//   function handleFormSubmit(event) {
//     event.preventDefault();
//   }

//   return (
//     <>
//       <h1>Staff Form</h1>
//       <form onSubmit={handleFormSubmit}>
//         <label htmlFor="staffName">Staff Name: </label>
//         <input
//           type="text"
//           name="staffName"
//           value={name}
//           required
//           onChange={handleNameChange}
//         />
//         <label htmlFor="email">Email: </label>
//         <input
//           type="email"
//           name="email"
//           value={email}
//           required
//           onChange={handleEmailChange}
//         />
//         <label htmlFor="password">Password: </label>
//         <input
//           type="password"
//           name="password"
//           value={password}
//           required
//           onChange={handlePasswordChange}
//         />
//         <button type="submit">Submit</button>
//       </form>
//       <p>Name: {name}</p>
//       <p>Email: {email}</p>
//       <p>Password: {password}</p>
//     </>
//   );
// }

//refactor:

// export default function MyForm() {
//   const [formValues, setFormValues] = useState({
//     staffName: "",
//     email: "",
//     password: "",
//   });

//   function handleInputChange(event) {
//     setFormValues({
//       ...formValues,
//       [event.target.name]: event.target.value,
//     });
//   }

//   function handleFormSubmit(event) {
//     event.preventDefault();
//   }

//   return (
//     <>
//       <h1>Staff Form</h1>
//       <form onSubmit={handleFormSubmit}>
//         <label htmlFor="staffName">Staff Name: </label>
//         <input
//           type="text"
//           name="staffName"
//           value={formValues.staffName}
//           required
//           onChange={handleInputChange}
//         />
//         <label htmlFor="email">Email: </label>
//         <input
//           type="email"
//           name="email"
//           value={formValues.email}
//           required
//           onChange={handleInputChange}
//         />
//         <label htmlFor="password">Password: </label>
//         <input
//           type="password"
//           name="password"
//           value={formValues.password}
//           required
//           onChange={handleInputChange}
//         />
//         <button type="submit">Submit</button>
//       </form>
//       <p>Name: {formValues.staffName}</p>
//       <p>Email: {formValues.email}</p>
//       <p>Password: {formValues.password}</p>
//     </>
//   );
// }
