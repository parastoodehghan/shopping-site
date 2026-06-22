import React from "react";

function FormInput({ register, type, title, id, error }) {
  return (
    <div className="flex flex-col gap-2">
      <label>{title}</label>
      <input
        {...register}
        type={type}
        id={id}
        className={`rounded-xl border-2 ${
          error ? "border-red-500" : "border-blue-300"
        }  p-2 `}
      />
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  );
}

export default FormInput;
