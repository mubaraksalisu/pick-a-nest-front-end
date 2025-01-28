import {
  LuLock,
  LuLogIn,
  LuHouse,
  LuUser,
  LuMail,
  LuPhone,
} from "react-icons/lu";
import TextIput from "../../components/TextInput/TextIput";
import Button from "../../components/Button/Button";

function Register() {
  return (
    <div className="authContainer">
      <div className="flex flex-col items-center mb-3">
        <span className="text-8xl text-blue-500 mb-5">
          <LuHouse />
        </span>
        <h1 className="text-2xl font-bold mb-1">Welcome to Pick a Nest</h1>
        <p className="text-center text-gray-700">
          Please fill in the form below to part of something great
        </p>
      </div>
      <div className="flex flex-col items-center w-full">
        <form className=" w-full">
          <div className="">
            <TextIput
              LeftIcon={<LuUser />}
              type="text"
              placeholder="First Name"
            />
            <TextIput
              LeftIcon={<LuUser />}
              type="text"
              placeholder="Last Name"
            />
            <TextIput LeftIcon={<LuMail />} type="email" placeholder="Email" />
            <TextIput
              LeftIcon={<LuLock />}
              type="text"
              placeholder="Password"
            />
            <TextIput LeftIcon={<LuPhone />} type="text" placeholder="Phone" />
            <Button ButtonIcon={<LuLogIn />}>Sign up</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;
