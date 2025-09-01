import { logo } from "../../images";
import { Navlnks } from "../../constants/Navlinks";

const ResponsiveMenu = ({ data }) => {
  return (
    <div
      className={`${data ? "left-0" : "-left-[100%]"}
        fixed top-0 h-screen w-[75%] dark:bg-gray-800 bg-gray-400
        sm:hidden flex flex-col justify-between px-8 pt-16 z-50
    }`}
    >
      <div>
        <img src={logo} alt="logo" className="w-16" />
        <ul>
          {Navlnks.map((item) => (
            <li key={item.id} className="py-2">
              <a href={item.link} className="font-display capitalize">
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="">
        <h1>Saroj's Website</h1>
      </div>
    </div>
  );
};

export default ResponsiveMenu;
