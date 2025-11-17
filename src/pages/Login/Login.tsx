import { LuLock, LuLogIn, LuMail } from "react-icons/lu";
import AuthHeader from "../../components/AuthHeader/AuthHeader";
import TextIput from "../../components/TextInput/TextIput";
import { useForm, SubmitHandler } from "react-hook-form";
import AuthFooter from "../../components/AuthFooter/AuthFooter";
import Button from "../../components/Button/Button";
import Joi from "joi";
import { joiResolver } from "@hookform/resolvers/joi";
import Link from "../../components/Link/Link";
import useLoginUser from "../../hooks/useLoginUser";

const schema = Joi.object({
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .min(5)
    .max(255),
  password: Joi.string().required().min(5).max(255),
});

interface FormData {
  email: string;
  password: string;
}

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: joiResolver(schema) });

  const { mutate, error } = useLoginUser();

  const onSubmit: SubmitHandler<FormData> = (data) => mutate(data);

  return (
    <div className="authContainer">
      {error && <p className="text-red-500 font-bold">{error.message}</p>}
      <AuthHeader
        title="Welcome Back"
        subtitle="Provide your email and password below to login"
      />
      <div className="flex flex-col items-center w-full">
        <form className=" w-full" onSubmit={handleSubmit(onSubmit)}>
          <TextIput
            errors={errors}
            fieldName="email"
            register={register}
            LeftIcon={<LuMail />}
            placeholder="Email"
            type="text"
          />
          <TextIput
            errors={errors}
            fieldName="password"
            register={register}
            LeftIcon={<LuLock />}
            placeholder="Password"
            type="password"
          />
          <Link
            link="/forgotPassword"
            className="mt-2 block justify-self-end text-xs font-bold"
          >
            Forgot your password?
          </Link>
          <Button type="submit" ButtonIcon={<LuLogIn />}>
            Sign in
          </Button>
        </form>
        <AuthFooter
          anchorText="Sign up"
          link="/signUp"
          paragraphText="Don't have an account?"
        />
      </div>
    </div>
  );
}

export default Login;
