import { useNavigate } from "react-router";
import { IoMdArrowBack } from "react-icons/io";

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 active:text-slate-900 rounded-md px-3 py-1 m-4 border-none "
    >
      <IoMdArrowBack />
      <span>Back</span>
    </button>
  );
};

export default BackButton;
