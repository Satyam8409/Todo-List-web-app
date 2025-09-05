import { NavLink } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

/* SchemaValidation using zod */
const forgotPasswordSchema = z.object({
  emailId: z.string().email("Invalid Email"),
});

export default function ForgotPassword() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(forgotPasswordSchema)
  });

  function onDataSubmit(formdata) {
    console.log(formdata);
    // Add your logic to handle password reset request here
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card w-96 bg-white shadow-xl">
        <div className="card-body">
          <h2 className="card-title justify-center text-3xl">Forgot Password</h2>
          <form onSubmit={handleSubmit(onDataSubmit)}>
            {/* email field */}
            <div className="form-control mt-4">
              <label className="label mb-1">
                <span className="label-text">Email</span>
              </label>
              <input
                className={`input input-bordered ${errors.emailId && 'input-error'}`}
                type="email"
                placeholder="john@example.com"
                {...register('emailId')}
              />
              {errors.emailId && (
                <span className="text-error">{errors.emailId.message}</span>
              )}
            </div>

            {/* submit button */}
            <div className="form-control mt-6">
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
            </div>
          </form>

          {/* link to go back to login page */}
          <div className="text-center mt-6">
            <span className="text-sm">
              <NavLink to="/login" className="link link-primary">
                Back to Login
              </NavLink>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}