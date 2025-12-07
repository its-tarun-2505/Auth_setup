import React from 'react';
import InputField from '../../UI/InputField';
import useSignupForm from '../../hooks/useSignupForm';
import styles from '../../stylesheets/auth.module.css';
import { Link } from 'react-router-dom';

const SignupForm = () => {
  const { form, setForm, error, loading, handleSubmit } = useSignupForm();

  return (
    <div className={styles.formCard}>
      <div className={styles.logo}>LOGO</div>
      <h1 className={styles.title}>Create Account</h1>
      <p className={styles.subtitle}>Start your journey with us</p>
      
      <form onSubmit={handleSubmit} noValidate autoComplete="off" className={styles.form}>
        <InputField
          id="name"
          label="Username"
          type="text"
          placeholder="e.g., User123"
          value={form.name}
          setValue={(val) => setForm({ ...form, name: val })}
          required
        />
        <InputField
          id="email"
          label="Email ID"
          type="text"
          placeholder="e.g., user@example.com"
          value={form.email}
          setValue={(val) => setForm({ ...form, email: val })}
          required
        />
        <InputField
          id="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={form.password}
          setValue={(val) => setForm({ ...form, password: val })}
          required
        />

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" disabled={loading} className={styles.submitBtn}>
          {loading ? "Creating Account..." : "Create Account"}
        </button>
      </form>
      
      <p className={styles.helpText}>
        Already have an account? <Link to="/login">Sign in here</Link>
      </p>
    </div>
  );
};

export default SignupForm;
