import React from "react";
import Button from "../components/button";
import FormInput from "../components/form-input";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { usersUrl } from "../constant/url";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router";
import { homeRoute, signUpRoute } from "../constant/routes";
import { STORAGELOGIN } from "../constant";

function Login() {
  const navigate = useNavigate();
  const schema = yup.object().shape({
    username: yup.string().required("username is required!"),
    password: yup.string().required("password is required!"),
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });
  const fieldsArray = [
    { id: 1, name: "username", title: "username", type: "text" },
    { id: 2, name: "password", title: "password", type: "password" },
  ];
  const onSubmit = (data) => {
    axios.get(usersUrl).then((res) => {
      const users = res.data;

      const userByUsername = users.find(
        (item) => item.username === data.username
      );

      if (!userByUsername) {
        toast.error("Username is incorrect!");
        return;
      }

      if (userByUsername.password !== data.password) {
        toast.error("Password is incorrect!");
        return;
      }

      toast.success("You have successfully logged in");
      localStorage.setItem(STORAGELOGIN, "true");
      navigate(homeRoute);
    });
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-80 mx-auto my-32 shadow-sm shadow-gray-300 rounded-md flex flex-col gap-8 p-6"
    >
      <h2 className="text-center font-bold text-2xl">Login</h2>
      <div className="flex flex-col gap-6">
        {fieldsArray.map((field) => (
          <FormInput
            key={field.id}
            register={register(field.name)}
            type={field.type}
            title={field.title}
            error={errors[field.name]?.message}
          />
        ))}
      </div>
      <Button title={"Login"} type={"submit"} />
      <NavLink to={signUpRoute} className="text-blue-500 text-xs">
        Havn't registered yet?
      </NavLink>
    </form>
  );
}

export default Login;
