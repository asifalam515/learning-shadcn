import Field from "../Field"
import FieldSet from "../FieldSet"

const LoginForm = () => {
  return (
    <div>
      <h1>Login Form</h1>
      <form action="">
        <FieldSet label="Enter Login Details">
          <Field label="email">
            <input
              type="email"
              name="email"
              id="email"
              placeholder="enter email address"
            />
          </Field>
        </FieldSet>
      </form>
    </div>
  )
}

export default LoginForm
