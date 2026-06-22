import React from "react";
import FormInput from "../components/form-input";
import Button from "../components/button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { usersUrl } from "../constant/url";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { loginRoute } from "../constant/routes";

function SignUp() {
  const schema = yup.object().shape({
    username: yup
      .string()
      .required("username is required!")
      .min(3, "username must be more than 3 characters!"),
    password: yup
      .string()
      .required("password is required!")
      .min(6, "password must be at least 6 characters!")
      .matches(/[A-Z]/, "must contain at least one uppercase letter")
      .matches(/[0-9]/, "must contain at least one number")
      .matches(
        /[!@#$%^&*(),.?":{}|<>]/,
        "must contain at least one special character"
      ),
  });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });
  const navigate = useNavigate();
  const formArray = [
    { id: 1, name: "username", title: "username", type: "text" },
    { id: 2, name: "password", title: "password", type: "text" },
  ];
  const onSubmit = (data) => {
    console.log(data);
    axios.post(usersUrl, {
      username: data.username,
      password: data.password,
    });
    reset();
    toast.success("your registration was successful");
    toast.success("please login to your account");
    // toast.error("try agian please!");
    navigate(loginRoute);
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-80 mx-auto my-32 flex flex-col gap-8 p-6 shadow-sm shadow-gray-300 rounded-md"
    >
      <h2 className="text-center font-bold text-2xl">Sign Up</h2>
      <div className="flex flex-col gap-6">
        {formArray.map((field) => (
          <FormInput
            key={field.id}
            title={field.title}
            register={register(field.name)}
            type={field.type}
            error={errors[field.name]?.message}
          />
        ))}
      </div>
      <Button type={"submit"} title={"Sign Up"} />
    </form>
  );
}

export default SignUp;
