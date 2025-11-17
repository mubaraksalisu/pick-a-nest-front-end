import { LuLock, LuLogIn, LuUser, LuMail, LuPhone } from "react-icons/lu";
import { useForm, SubmitHandler } from "react-hook-form";
import Joi from "joi";
import { joiResolver } from "@hookform/resolvers/joi";
import TextIput from "../../components/TextInput/TextIput";
import Button from "../../components/Button/Button";
import AuthHeader from "../../components/AuthHeader/AuthHeader";
import AuthFooter from "../../components/AuthFooter/AuthFooter";
import useAddUser from "../../hooks/useAddUser";
import { UserData } from "../../services/userServices";

const schema = Joi.object({
  firstName: Joi.string().required().min(3).max(50).trim().label("First Name"),
  lastName: Joi.string().required().min(3).max(50).trim().label("Last Name"),
  email: Joi.string()
    .required()
    .email({ tlds: { allow: false } })
    .label("Email"),
  password: Joi.string().required().min(5).max(255).label("Password"),
  phone: Joi.string().required().min(5).max(20).label("Phone"),
});

// type RegisterData = {
//   firstName: string;
//   lastName: string;
//   email: string;
//   password: string;
//   phone: string;
// };

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserData>({ resolver: joiResolver(schema) });

  const { mutate, error } = useAddUser();

  const onSubmit: SubmitHandler<UserData> = (data) => {
    mutate(data);
  };

  return (
    <div className="authContainer">
      {error && <p className="text-red-500 font-bold">{error.message}</p>}
      <AuthHeader
        title="Welcome to Pick a Nest"
        subtitle="Please fill in the form below to part of something great"
      />
      <div className="flex flex-col items-center w-full">
        <form className=" w-full" onSubmit={handleSubmit(onSubmit)}>
          <TextIput
            LeftIcon={<LuUser />}
            fieldName="firstName"
            errors={errors}
            type="text"
            placeholder="First Name"
            register={register}
          />
          <TextIput
            LeftIcon={<LuUser />}
            fieldName="lastName"
            errors={errors}
            type="text"
            placeholder="Last Name"
            register={register}
          />
          <TextIput
            LeftIcon={<LuMail />}
            fieldName="email"
            errors={errors}
            type="email"
            placeholder="Email"
            register={register}
          />
          <TextIput
            LeftIcon={<LuLock />}
            fieldName="password"
            errors={errors}
            type="password"
            placeholder="Password"
            register={register}
          />
          <TextIput
            LeftIcon={<LuPhone />}
            fieldName="phone"
            errors={errors}
            type="text"
            placeholder="Phone"
            register={register}
          />
          <Button type="submit" ButtonIcon={<LuLogIn />}>
            Sign up
          </Button>
        </form>
        <AuthFooter
          link="/login"
          anchorText="Sign in"
          paragraphText="Already have an account?"
        />
      </div>
    </div>
  );
}

export default Register;
