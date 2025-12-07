import React from 'react';
import InputField from '../../UI/InputField';
import useLoginForm from '../../hooks/useLoginForm';
import styles from '../../stylesheets/auth.module.css';
import { Link } from 'react-router-dom';

const LoginForm = () => {
  const { form, setForm, error, loading, handleSubmit } = useLoginForm();

  return (
    <div className={styles.formCard}>
      <div className={styles.logo}>LOGO</div>
      <h1 className={styles.title}>Welcome Back</h1>
      <p className={styles.subtitle}>Please sign in to your account</p>
      
      <form onSubmit={handleSubmit} noValidate autoComplete="off" className={styles.form}>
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
          value={form.password}
          setValue={(val) => setForm({ ...form, password: val })}
          required
        />

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" disabled={loading} className={styles.submitBtn}>
          {loading ? "Login..." : "Login User"}
        </button>
      </form>
      
      <p className={styles.helpText}>
        Don't have an account? <Link to="/register">Sign up here</Link>
      </p>
    </div>
  );
};

export default LoginForm;
