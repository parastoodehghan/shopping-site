import React from "react";

function Button({ type, onClick, title, ...props }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="bg-blue-500 text-white py-2 px-4 rounded-xl text-center cursor-pointer hover:bg-blue-400 "
    >
      {title}
    </button>
  );
}

export default Button;
