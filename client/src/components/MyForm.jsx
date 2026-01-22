export default function MyForm({ robot, robotId }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    const userForm = document.getElementById("invest-form");
    const formDataTemplate = new FormData(userForm);
    const formValues = Object.fromEntries(formDataTemplate);
    //Doesn't look like default values can be submitted, so adding it in here:
    formValues.robot = robotId;
    console.error(formValues);

    fetch("https://react-fullstack-server-b2ff.onrender.com/investors", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ formValues }),
    });
  };

  return (
    <section id="section-form">
      <form onSubmit={handleSubmit} id="invest-form">
        <fieldset>
          <legend>Invest Your Credits In...</legend>
          {robot}
          <input type="number" id="hide-me" name="robot" value={robotId} />
          <div>
            <label htmlFor="my-name">Name: </label>
            <input type="text" name="investor" required maxLength="30" />
          </div>
          <div>
            <label htmlFor="amount">Investing: </label>
            <input type="number" name="amount" required maxLength="30" />
          </div>
        </fieldset>
        <button type="submit">Invest</button>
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
