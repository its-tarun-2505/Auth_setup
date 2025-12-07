import React from "react";
import styles from "../stylesheets/inputField.module.css";

const InputField = ({
    id,
    label,
    type = "text",
    placeholder = "",
    value,
    setValue,
    required,
    ...rest
}) => {
    return (
        <div className={styles.inputWrapper}>
            {label && id && (
                <label htmlFor={id} className={styles.label}>
                    {label}
                    {required && <sup>*</sup>}
                </label>
            )}

            <input
                id={id}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={(e) => setValue?.(e.target.value)}
                className={styles.input}
                {...rest}
            />
        </div>
    );
};

export default InputField;
