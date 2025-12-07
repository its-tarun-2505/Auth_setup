import React from 'react';
import { Outlet } from 'react-router-dom';
import style from '../stylesheets/auth.module.css';

const AuthLayout = () => {
  return (
    <div className={style["auth-container"]}>
      <div className={style["auth-wrapper"]}>
        <div className={style["image-section"]}>
          <div className={style["image-content"]}>
            <h2>Welcome Back</h2>
            <p>Sign in to continue to your account</p>
          </div>
        </div>
        <div className={style["form-section"]}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
